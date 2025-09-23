"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import CodeBlock from '@tiptap/extension-code-block';
import Blockquote from '@tiptap/extension-blockquote';

export default function AdminDashboard() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const router = useRouter();

  // Initialize Tiptap editor
  const editor = useEditor({
    extensions: [
      StarterKit,
      Link.configure({ openOnClick: false }),
      Image,
      CodeBlock,
      Blockquote,
    ],
    content: content || '<p></p>',
    // Avoid SSR/hydration mismatch in Next.js App Router
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      setContent(editor.getHTML());
    },
  });

  useEffect(() => {
    // Check server-side session via cookie
    (async () => {
      try {
        const sessionRes = await fetch('/api/admin/session');
        if (!sessionRes.ok) {
          router.push('/admin');
          return;
        }
        await fetchPosts();
      } catch (e) {
        router.push('/admin');
      }
    })();
  }, []);

  async function fetchPosts(passedToken?: string | null) {
    setLoading(true);
    setError("");
    try {
      // Server uses cookie-based auth; Authorization header not required
      const res = await fetch('/api/blog');
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || 'Failed to load posts');
        setPosts([]);
      } else if (!Array.isArray(data)) {
        setError('Unexpected response from server');
        setPosts([]);
      } else {
        setPosts(data);
      }
    } catch (err) {
      setError("Failed to load posts");
    }
    setLoading(false);
  }

  function handleLogout() {
    // Call server logout to clear cookie then redirect
    (async () => {
      try {
        await fetch('/api/admin/logout', { method: 'POST', credentials: 'same-origin' });
      } catch (e) {
        console.error('Logout failed', e);
      }
      router.push('/admin');
    })();
  }

  function resetForm() {
    setTitle("");
    setSlug("");
    setSlugTouched(false);
    setContent("");
    setImageUrl(null);
    setEditingId(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setSaving(true);
    setError("");
    try {
      const token = localStorage.getItem("adminToken");
      const method = editingId ? 'PUT' : 'POST';
      const url = editingId ? `/api/blog/${editingId}` : '/api/blog';
      const res = await fetch(url, {
        method,
        credentials: 'same-origin',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ title, slug, content, imageUrl }),
      });
      const data = await res.json();
      if (!res.ok) {
        // Log full error response for debugging
        console.error('Save post error:', data);
        setError((data && (data.error || data.message)) || JSON.stringify(data) || 'Failed to save post');
      } else {
        resetForm();
        await fetchPosts(token);
      }
    } catch (err) {
      setError('Failed to save post');
    }
    setSubmitting(false);
    setSaving(false);
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      // If running locally and a local upload endpoint exists, use it
      const useLocal = typeof window !== 'undefined' && (process.env.NODE_ENV !== 'production');
      if (useLocal) {
        const formRes = await fetch(`/api/uploads/local?filename=${encodeURIComponent(file.name)}`, {
          method: 'POST',
          body: file,
        });
        const data = await formRes.json();
        if (!formRes.ok) throw new Error(data?.error || 'Local upload failed');
        setImageUrl(data.publicUrl);
      } else {
        // Request presigned URL from server
        const res = await fetch('/api/uploads', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ filename: file.name, contentType: file.type }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || 'Failed to get upload url');

        // Upload directly to S3 using the presigned URL
        const uploadRes = await fetch(data.uploadUrl, { method: 'PUT', body: file, headers: { 'Content-Type': file.type } });
        if (!uploadRes.ok) throw new Error('Upload failed');

        // Use the public URL returned by the server
        setImageUrl(data.publicUrl);
      }
    } catch (err: any) {
      console.error(err);
      setError(err?.message || 'Failed to upload image');
    }
    setUploading(false);
  }

  async function handleWordFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      if (file.name.toLowerCase().endsWith('.docx')) {
        // Read the file as an ArrayBuffer
        const arrayBuffer = await file.arrayBuffer();
        // Dynamically import mammoth in the browser build
        const mammoth = await import('mammoth');
        const result = await mammoth.convertToHtml({ arrayBuffer });
  const html = result?.value || '';
  setContent(html);
  if (editor) editor.commands.setContent(html);
      } else if (file.name.toLowerCase().endsWith('.md')) {
        // Read markdown file as text and convert to HTML
        const text = await file.text();
        const { marked } = await import('marked');
  const html = marked.parse(text);
  setContent(html);
  if (editor) editor.commands.setContent(html);
      } else if (file.name.toLowerCase().endsWith('.pdf')) {
        // Extract text from PDF using pdfjs-dist (use legacy build path and CDN worker fallback)
        try {
          // @ts-ignore - pdfjs-dist types/paths differ across installs; import dynamically at runtime
          const pdfjsLib: any = await import('pdfjs-dist/legacy/build/pdf');
          // Use a CDN worker as a fallback so the build doesn't need to resolve worker entry paths
          pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://unpkg.com/pdfjs-dist@latest/build/pdf.worker.min.js';
          const arrayBuffer = await file.arrayBuffer();
          const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
          let text = '';
          for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const content = await page.getTextContent();
            text += content.items.map((item: any) => item.str).join(' ') + '\n';
          }
          setContent(text);
          if (editor) editor.commands.setContent(`<p>${text.replace(/\n/g, '<br/>')}</p>`);
        } catch (err) {
          console.error('PDF parsing not available', err);
          setError('PDF parsing not available in this environment.');
        }
      } else {
        setError('Please upload a .docx, .md, or .pdf file');
        setUploading(false);
        return;
      }
    } catch (err: any) {
      console.error('File conversion failed', err);
      setError(err?.message || 'Failed to convert file');
    }
    setUploading(false);
  }

  function handleEditClick(post: any) {
    setEditingId(post.id);
    setTitle(post.title || '');
    setSlug(post.slug || '');
    setSlugTouched(true);
    setContent(post.content || '');
    setImageUrl(post.imageUrl || null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleDelete(id: number) {
    if (!confirm('Delete this post?')) return;
    setSubmitting(true);
    setDeletingId(id);
    setError("");
    try {
      const token = localStorage.getItem("adminToken");
      const res = await fetch(`/api/blog/${id}`, {
        method: 'DELETE',
        credentials: 'same-origin',
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || 'Failed to delete post');
      } else {
        await fetchPosts(token);
      }
    } catch (err) {
      setError('Failed to delete post');
    }
    setSubmitting(false);
    setDeletingId(null);
  }

  // Dashboard layout (sidebar removed)
  return (
    <div className="min-h-screen bg-gray-100">
      <main className="max-w-5xl mx-auto p-10">
        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          {/* Summary cards */}
          <div className="flex gap-4">
            <div className="bg-white shadow rounded-lg px-6 py-4 flex flex-col items-center">
              <span className="text-lg font-semibold text-gray-700">Total Posts</span>
              <span className="text-2xl font-bold text-blue-600">{posts.length}</span>
            </div>
            {/* Add more summary cards here if needed */}
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-8 mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-900">Create / Edit Blog Post</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input
                value={title}
                onChange={e => {
                  setTitle(e.target.value);
                  if (!slugTouched) {
                    const generated = e.target.value
                      .toLowerCase()
                      .replace(/[^a-z0-9\s-]/g, '')
                      .replace(/\s+/g, '-')
                      .replace(/-+/g, '-');
                    setSlug(generated);
                  }
                }}
                placeholder="Title"
                className="border p-2 rounded w-full text-gray-900"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Slug</label>
              <input
                value={slug}
                onChange={e => {
                  setSlug(e.target.value);
                  setSlugTouched(true);
                }}
                onBlur={() => setSlugTouched(true)}
                placeholder="Slug"
                className="border p-2 rounded w-full text-gray-900"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
              <div className="border rounded bg-white shadow-sm">
                {/* Prominent Tiptap toolbar */}
                <div className="flex gap-2 border-b py-2 px-3 bg-white">
                  <button
                    type="button"
                    onClick={() => editor?.chain().focus().toggleBold().run()}
                    className={"px-3 py-1 rounded transition " + (editor?.isActive('bold') ? 'bg-blue-600 text-white' : 'bg-gray-100')}
                  >
                    B
                  </button>
                  <button
                    type="button"
                    onClick={() => editor?.chain().focus().toggleItalic().run()}
                    className={"px-3 py-1 rounded transition " + (editor?.isActive('italic') ? 'bg-blue-600 text-white' : 'bg-gray-100')}
                  >
                    I
                  </button>
                  <button
                    type="button"
                    onClick={() => editor?.chain().focus().toggleStrike().run()}
                    className={"px-3 py-1 rounded transition " + (editor?.isActive('strike') ? 'bg-blue-600 text-white' : 'bg-gray-100')}
                  >
                    S
                  </button>
                  <button
                    type="button"
                    onClick={() => editor?.chain().focus().toggleBulletList().run()}
                    className={"px-3 py-1 rounded transition " + (editor?.isActive('bulletList') ? 'bg-blue-600 text-white' : 'bg-gray-100')}
                  >
                    • List
                  </button>
                  <button
                    type="button"
                    onClick={() => editor?.chain().focus().toggleOrderedList().run()}
                    className={"px-3 py-1 rounded transition " + (editor?.isActive('orderedList') ? 'bg-blue-600 text-white' : 'bg-gray-100')}
                  >
                    1. List
                  </button>
                  <button
                    type="button"
                    onClick={() => editor?.chain().focus().toggleHeading({ level: 1 }).run()}
                    className={"px-3 py-1 rounded transition " + (editor?.isActive('heading', { level: 1 }) ? 'bg-blue-600 text-white' : 'bg-gray-100')}
                  >
                    H1
                  </button>
                  <button
                    type="button"
                    onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}
                    className={"px-3 py-1 rounded transition " + (editor?.isActive('heading', { level: 2 }) ? 'bg-blue-600 text-white' : 'bg-gray-100')}
                  >
                    H2
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const url = prompt('Enter URL');
                      if (url) editor?.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
                    }}
                    className="px-3 py-1 rounded bg-gray-100"
                  >
                    🔗
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const src = prompt('Image URL');
                      if (src) editor?.chain().focus().setImage({ src }).run();
                    }}
                    className="px-3 py-1 rounded bg-gray-100"
                  >
                    🖼️
                  </button>
                </div>
                <div className="relative">
                  <div className="p-4">
                    <EditorContent editor={editor} className="min-h-[320px] bg-white text-gray-900 p-2 prose max-w-none text-lg" />
                  </div>
                  {editor && editor.isEmpty && (
                    <div className="pointer-events-none absolute inset-0 p-6 text-gray-700 text-lg">Write your blog post content here...</div>
                  )}
                </div>
              </div>
              <div className="text-xs text-gray-500 mt-1">You can also upload a Word (.docx) file below to fill this content automatically.</div>
              <div className="text-sm text-gray-600 mt-1">{content.length} characters</div>
              <div className="mt-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Or upload Word file (.docx)</label>
                <input type="file" accept=".docx,.md,.pdf" onChange={handleWordFileChange} />
              </div>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Featured Image</label>
              <div className="flex items-center gap-3">
                <input type="file" accept="image/*" onChange={handleFileChange} />
                {uploading ? <div className="text-sm text-gray-600">Uploading...</div> : null}
                {imageUrl ? (
                  <div className="flex items-center gap-2">
                    <img
                      src={imageUrl}
                      alt="preview"
                      className="w-28 h-20 object-cover rounded border"
                      onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                    />
                    <button type="button" onClick={() => setImageUrl(null)} className="text-sm text-red-600">Remove</button>
                  </div>
                ) : (
                  <div className="w-28 h-20 bg-gray-100 rounded flex items-center justify-center text-gray-400">No image</div>
                )}
              </div>
            </div>
            <div className="flex gap-2 md:col-span-2">
              <button disabled={submitting || saving} type="submit" className="bg-blue-600 text-white px-6 py-2 rounded flex items-center gap-2">
                {saving ? (
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                  </svg>
                ) : null}
                {editingId ? 'Save' : 'Create'}
              </button>
              {editingId && <button type="button" onClick={resetForm} className="bg-gray-300 px-6 py-2 rounded">Cancel</button>}
            </div>
          </form>
        </div>
        <div className="bg-white rounded-lg shadow p-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-900">Blog Posts</h2>
          {loading ? (
            <div>Loading...</div>
          ) : error ? (
            <div className="text-red-500">{error}</div>
          ) : posts.length === 0 ? (
            <div className="text-gray-700">No posts found.</div>
          ) : (
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {posts.map(post => (
                <li key={post.id} className="border rounded-lg p-6 shadow-sm bg-gray-50 flex flex-col gap-2">
                  <div className="font-bold text-gray-900 text-lg">{post.title}</div>
                  <div className="text-gray-700 text-sm">{post.slug}</div>
                  <div className="mt-2 text-gray-900 text-sm">{post.content.slice(0, 100)}...</div>
                  {post.imageUrl ? (
                    <div className="mt-2">
                      <img
                        src={post.imageUrl}
                        alt={post.title}
                        className="w-full h-32 object-cover rounded"
                        onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                      />
                    </div>
                  ) : (
                    <div className="mt-2 w-full h-32 bg-gray-100 rounded flex items-center justify-center text-gray-400">No image</div>
                  )}
                  <div className="mt-2 flex gap-2">
                    <button onClick={() => handleEditClick(post)} className="text-sm bg-yellow-400 px-4 py-1 rounded">Edit</button>
                    <button onClick={() => handleDelete(post.id)} className="text-sm bg-red-500 text-white px-4 py-1 rounded flex items-center gap-2">
                      {deletingId === post.id ? (
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                        </svg>
                      ) : null}
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  );
}
