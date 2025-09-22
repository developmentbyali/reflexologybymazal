"use client";
// Simple error boundary for Lexical
function LexicalErrorBoundary({ children }: { children: React.ReactNode }) {
  return children;
}
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { FORMAT_TEXT_COMMAND, UNDO_COMMAND, REDO_COMMAND } from "lexical";
import { INSERT_UNORDERED_LIST_COMMAND, ListNode, ListItemNode } from "@lexical/list";
import { TOGGLE_LINK_COMMAND } from "@lexical/link";
// Custom Lexical ImageNode implementation
import { LexicalNode, DecoratorNode } from "lexical";

class ImageNode extends DecoratorNode<JSX.Element> {
  __src: string;
  __alt: string;
  static getType() {
    return "image";
  }
  static clone(node: ImageNode) {
    return new ImageNode(node.__src, node.__alt, node.__key);
  }
  static importJSON(serializedNode: { src?: string; alt?: string; key?: string }) {
    return new ImageNode(serializedNode.src || "", serializedNode.alt || "", serializedNode.key);
  }
  constructor(src: string = "", alt: string = "", key?: string) {
    super(key);
    this.__src = src;
    this.__alt = alt;
  }
  createDOM() {
    const span = document.createElement("span");
    return span;
  }
  updateDOM() {
    return false;
  }
  decorate() {
    return <img src={this.__src} alt={this.__alt} style={{ maxWidth: "100%", borderRadius: "8px" }} />;
  }
}

function $createImageNode(src: string, alt: string) {
  return new ImageNode(src, alt);
}

// Custom LexicalToolbar component (must be top-level)
function LexicalToolbar() {
  const [editor] = useLexicalComposerContext();
  // Helper functions for link and image
  function insertLink() {
    const url = prompt("Enter link URL:");
    if (!url) return;
    const text = prompt("Enter link text (optional):");
    if (text) {
      editor.update(() => {
        const selection = window.getSelection();
        if (selection && selection.rangeCount > 0) {
          const range = selection.getRangeAt(0);
          range.deleteContents();
          range.insertNode(document.createTextNode(text));
        }
      });
    }
    editor.dispatchCommand(TOGGLE_LINK_COMMAND, url);
  }
  function insertImage() {
    const src = prompt("Enter image URL:");
    if (!src) return;
    const alt = prompt("Enter alt text (optional):");
    editor.update(() => {
      const selection = $getSelection();
      if (selection) {
        selection.insertNodes([$createImageNode(src, alt || "")]);
      }
    });
  }
  return (
    <div className="flex gap-2 border-b py-2 mb-2 bg-gray-800">
      <button type="button" title="Bold" className="px-2 py-1 rounded bg-gray-700 text-white hover:bg-blue-700" onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "bold")}>B</button>
      <button type="button" title="Italic" className="px-2 py-1 rounded bg-gray-700 text-white hover:bg-blue-700" onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "italic")}>I</button>
      <button type="button" title="Underline" className="px-2 py-1 rounded bg-gray-700 text-white hover:bg-blue-700" onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "underline")}>U</button>
      <button type="button" title="List" className="px-2 py-1 rounded bg-gray-700 text-white hover:bg-blue-700" onClick={() => editor.dispatchCommand(INSERT_UNORDERED_LIST_COMMAND, undefined)}>• List</button>
      <button type="button" title="Undo" className="px-2 py-1 rounded bg-gray-700 text-white hover:bg-blue-700" onClick={() => editor.dispatchCommand(UNDO_COMMAND, undefined)}>↺</button>
      <button type="button" title="Redo" className="px-2 py-1 rounded bg-gray-700 text-white hover:bg-blue-700" onClick={() => editor.dispatchCommand(REDO_COMMAND, undefined)}>↻</button>
      <button type="button" title="Insert Link" className="px-2 py-1 rounded bg-gray-700 text-white hover:bg-blue-700" onClick={insertLink}>🔗</button>
      <button type="button" title="Insert Image" className="px-2 py-1 rounded bg-gray-700 text-white hover:bg-blue-700" onClick={insertImage}>🖼️</button>
    </div>
  );
}
// Lexical commands
// Lexical commands already imported above
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { $generateHtmlFromNodes } from "@lexical/html";
// Custom Lexical toolbar implementation
import { ListPlugin } from "@lexical/react/LexicalListPlugin";
import { LinkPlugin } from "@lexical/react/LexicalLinkPlugin";
import { LinkNode } from "@lexical/link";
import { AutoFocusPlugin } from "@lexical/react/LexicalAutoFocusPlugin";
import { $getRoot, $getSelection } from "lexical";

// load SimpleMDE only on client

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
    } catch (err: any) {
      console.error(err);
      setError(err?.message || 'Failed to upload image');
    }
    setUploading(false);
  }

  async function handleWordFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    // Only accept .docx for now
    if (!file.name.toLowerCase().endsWith('.docx')) {
      setError('Please upload a .docx file');
      return;
    }
    setUploading(true);
    setError('');
    try {
      // Read the file as an ArrayBuffer
      const arrayBuffer = await file.arrayBuffer();
      // Dynamically import mammoth in the browser build
      const mammoth = await import('mammoth');
      const result = await mammoth.convertToHtml({ arrayBuffer });
      const html = result?.value || '';
      // Set the converted HTML into the content field.
      // Note: downstream rendering should handle/render HTML safely.
      setContent(html);
    } catch (err: any) {
      console.error('Word conversion failed', err);
      setError(err?.message || 'Failed to convert Word file');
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

  // Sidebar navigation and dashboard layout
  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg flex flex-col justify-between py-8 px-6">
        <div>
          <h2 className="text-2xl font-bold mb-8 text-blue-700">Admin Panel</h2>
          <nav className="flex flex-col gap-4">
            <a href="/admin/dashboard" className="text-blue-600 font-semibold hover:underline">Dashboard</a>
            <a href="/about" className="text-gray-700 hover:text-blue-600">Site About</a>
            <a href="/pricing" className="text-gray-700 hover:text-blue-600">Pricing</a>
            <a href="/" className="text-gray-700 hover:text-blue-600">View Site</a>
          </nav>
        </div>
        <button onClick={handleLogout} className="mt-8 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded">Logout</button>
      </aside>
      {/* Main content */}
      <main className="flex-1 p-10">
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
              <LexicalComposer initialConfig={{
                namespace: "BlogEditor",
                theme: {
                  paragraph: "mb-2",
                  text: {
                    base: "text-gray-900"
                  },
                },
                nodes: [
                  ListNode,
                  ListItemNode,
                  LinkNode,
                  ImageNode,
                ],
                onError(error) { console.error(error); },
              }}>
                <div className="border rounded bg-white">
                  {/* Full-featured toolbar */}
                  <LexicalToolbar />
                  <RichTextPlugin
                    contentEditable={<ContentEditable className="p-3 w-full min-h-[160px] bg-white text-gray-900 focus:outline-blue-400" />}
                    placeholder={<div className="text-gray-400">Write your blog post content here...</div>}
                    ErrorBoundary={LexicalErrorBoundary}
                  />
                  <HistoryPlugin />
                  <ListPlugin />
                  <LinkPlugin />
                  <AutoFocusPlugin />
                  <OnChangePlugin onChange={editorState => {
                    editorState.read(() => {
                      // Get the editor instance from LexicalComposerContext
                      const [editor] = useLexicalComposerContext();
                      const html = $generateHtmlFromNodes(editor, null);
                      setContent(html);
                    });
                  }} />
                </div>
              </LexicalComposer>
              <div className="text-xs text-gray-500 mt-1">You can also upload a Word (.docx) file below to fill this content automatically.</div>
              <div className="text-sm text-gray-600 mt-1">{content.length} characters</div>
              <div className="mt-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Or upload Word file (.docx)</label>
                <input type="file" accept=".docx" onChange={handleWordFileChange} />
              </div>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Featured Image</label>
              <div className="flex items-center gap-3">
                <input type="file" accept="image/*" onChange={handleFileChange} />
                {uploading ? <div className="text-sm text-gray-600">Uploading...</div> : null}
                {imageUrl ? <img src={imageUrl} alt="preview" className="w-24 h-16 object-cover rounded" /> : null}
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
                  <div className="mt-2 text-gray-700 text-sm">{post.content.slice(0, 100)}...</div>
                  {post.imageUrl ? (
                    <div className="mt-2">
                      <img src={post.imageUrl} alt={post.title} className="w-full h-32 object-cover rounded" />
                    </div>
                  ) : null}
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
