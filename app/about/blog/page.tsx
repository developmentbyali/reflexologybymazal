

import Link from 'next/link';
import Image from 'next/image';
import LikeButtonWrapper from '../../components/LikeButtonWrapper';
import fs from 'fs/promises';
import path from 'path';
import matter from 'gray-matter';

export const metadata = {
  title: 'Blog - Reflexology by Mazal',
  description: 'Read articles and resources about reflexology, treatments, and wellness from Reflexology by Mazal.',
};

interface BlogMeta {
  title: string;
  date?: string | null;
  readTime?: string | null;
  imageUrl?: string | null;
  slug: string;
}

async function getPosts(): Promise<BlogMeta[]> {
  const postsDir = path.join(process.cwd(), 'app', 'about', 'blog', 'posts');
  let files: string[] = [];
  try {
    files = await fs.readdir(postsDir);
  } catch (err) {
    // no posts folder or other fs error
    return [];
  }

  const mdxFiles = files.filter((f) => f.endsWith('.mdx'));
  const posts: BlogMeta[] = [];
  for (const file of mdxFiles) {
    const full = path.join(postsDir, file);
    try {
      const raw = await fs.readFile(full, 'utf8');
      const { data } = matter(raw);
      const slug = file.replace(/\.mdx$/, '');
      posts.push({
        title: data.title || slug,
        slug,
        date: data.date ? new Date(data.date).toISOString() : null,
        imageUrl: data.image || null,
        readTime: data.readTime || null,
      });
    } catch (err) {
      // skip invalid file
      continue;
    }
  }

  posts.sort((a, b) => {
    const da = a.date ? new Date(a.date).getTime() : 0;
    const db = b.date ? new Date(b.date).getTime() : 0;
    return db - da;
  });

  return posts;
}

export default async function BlogPage() {
  const posts = await getPosts();
  function formatDate(iso?: string | null) {
    if (!iso) return '';
    try {
      const d = new Date(iso);
      return d.toLocaleString('en-US', { month: 'short', day: 'numeric' });
    } catch {
      return String(iso);
    }
  }
  return (
    <div className="min-h-screen w-full bg-white px-4 py-10">
  <h1 className="text-[15px] font-light text-left mb-8 tracking-wide" style={{ fontFamily: 'sans-serif !important', color: '#4a6d7e' }}>All Posts</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {posts.map(post => (
          <Link href={`/about/blog/${post.slug}`} key={post.slug} className="block overflow-hidden transition cursor-pointer relative group focus:outline-none focus:ring-0">
            <div className="relative w-full h-64 md:h-[460px]">
              {post.imageUrl ? (
                <Image src={post.imageUrl} alt={post.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 450px" />
              ) : (
                <div className="absolute inset-0 w-full h-full bg-gray-200" />
              )}
              <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/25 to-black/60"></div>

              <div className="absolute top-7 left-4 text-white text-sm flex items-center  border-0 shadow-none">
               <span className="px-3 py-1 border-0 font-sans text-[12px] font-light" style={{ fontFamily: 'sans-serif' }}>{formatDate(post.date)}</span>
               <span className="px-3 py-1 border-0 font-sans text-[12px] font-light" style={{ fontFamily: 'sans-serif' }}>{post.readTime || '—'}</span>
              </div>

              <div className="absolute top-4 right-4 text-white/90"> 
                <button aria-label="more" className="p-2 rounded-full">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="5" r="1.6" fill="white"/>
                    <circle cx="12" cy="12" r="1.6" fill="white"/>
                    <circle cx="12" cy="19" r="1.6" fill="white"/>
                  </svg>
                </button>
              </div>

              <div className="absolute left-6 bottom-8 right-6 text-white">
                <h2 className="font-cinzel text-[26px] leading-tight drop-shadow-md text-white transition-colors group-hover:text-[#0e3c53]">{post.title}</h2>
                  <div className="mt-4 border-t border-white/40 pt-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {/* Like button (client) */}
                      <div>
                        {/* Client component - LikeButtonWrapper is a client component */}
                        <LikeButtonWrapper slug={post.slug} />
                      </div>
                    </div>
                  <div className="text-sm text-white/80">&nbsp;</div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
