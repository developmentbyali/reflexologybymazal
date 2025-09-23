

import Link from 'next/link';
import Image from 'next/image';
import LikeButtonWrapper from '../../components/LikeButtonWrapper';
import prisma from '../../../lib/prisma';

export const metadata = {
  title: 'Blog - Reflexology by Mazal',
  description: 'Read articles and resources about reflexology, treatments, and wellness from Reflexology by Mazal.',
};

interface BlogMeta {
  id: number;
  title: string;
  date: string;
  readTime?: string | null;
  imageUrl?: string | null;
  slug: string;
}

async function getPosts(): Promise<BlogMeta[]> {
  const posts = await prisma.blogPost.findMany({
    orderBy: { createdAt: 'desc' },
    select: { id: true, title: true, slug: true, createdAt: true, imageUrl: true },
  });
  return posts.map((p: { id: number; title: string; slug: string; createdAt: Date; imageUrl?: string | null }) => ({
    id: p.id,
    title: p.title,
    slug: p.slug,
    date: p.createdAt.toISOString(),
    imageUrl: p.imageUrl
  }));
}

export default async function BlogPage() {
  const posts = await getPosts();
  function formatDate(iso: string) {
    try {
      const d = new Date(iso);
      return d.toLocaleString('en-US', { month: 'short', day: 'numeric' });
    } catch {
      return iso;
    }
  }
  return (
    <div className="min-h-screen w-full bg-white px-4 py-10">
      <h1 className="font-cinzel text-3xl md:text-4xl text-[#1a4150] mb-8 font-normal tracking-wide text-center">All Posts</h1>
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

              <div className="absolute top-4 left-4 text-white text-sm flex items-center gap-3 border-0 shadow-none">
                <span className="px-3 py-1 border-0">{formatDate(post.date)}</span>
                <span className="px-3 py-1 border-0">{post.readTime || '—'}</span>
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
                <h2 className="font-cinzel text-2xl md:text-3xl lg:text-4xl leading-tight drop-shadow-md text-white transition-colors group-hover:text-[#0e3c53]">{post.title}</h2>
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
