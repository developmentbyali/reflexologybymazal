

import Link from 'next/link';
import prisma from '../../../lib/prisma';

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
  return (
    <div className="min-h-screen w-full bg-white px-4 py-10">
      <h1 className="font-cinzel text-3xl md:text-4xl text-[#1a4150] mb-8 font-normal tracking-wide text-center">All Posts</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {posts.map(post => (
          <Link href={`/about/blog/${post.slug}`} key={post.slug}>
            <div className="rounded-lg overflow-hidden shadow hover:shadow-lg transition cursor-pointer bg-white relative">
              {post.imageUrl ? <img src={post.imageUrl} alt={post.title} className="w-full h-64 object-cover" /> : null}
              <div className="absolute top-4 left-4 text-white bg-black bg-opacity-50 px-3 py-1 rounded text-sm">
                {post.date} • {post.readTime}
              </div>
              <div className="p-6">
                <h2 className="font-cinzel text-2xl text-[#1a4150] mb-2">{post.title}</h2>
                {/* Optionally add excerpt here */}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
