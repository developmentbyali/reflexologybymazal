import React from 'react';
import prisma from '../../../../lib/prisma';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default async function BlogPostPage({ params }: any) {
  // Decode and normalize slug
  let rawSlug = params.slug || '';
  let slug = decodeURIComponent(rawSlug).toLowerCase().replace(/\s+/g, '-');
  let post = await prisma.blogPost.findUnique({ where: { slug } });

  // Fuzzy match if exact not found
  if (!post) {
    const candidates = await prisma.blogPost.findMany({
      where: {
        slug: { contains: slug },
      },
      orderBy: { createdAt: 'desc' },
    });
    if (candidates.length > 0) {
      post = candidates[0];
    }
  }

  if (!post) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-white">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Post not found</h1>
          <p className="text-gray-600">Sorry, the blog post you are looking for does not exist.</p>
          <div className="mt-4 text-xs text-gray-400">Tried slug: <code>{slug}</code></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-white px-4 py-10 flex flex-col items-center">
      <div className="max-w-2xl w-full bg-white rounded-lg shadow p-8">
        <div className="mb-4 text-gray-500 text-sm">{post.createdAt.toISOString().split('T')[0]}</div>
        <h1 className="font-cinzel text-3xl text-[#1a4150] mb-6">{post.title}</h1>
        {post.imageUrl ? <img src={post.imageUrl} alt={post.title} className="w-full h-64 object-cover rounded mb-6" /> : null}
        <div
          className="prose prose-base max-w-none text-gray-900"
          style={{
            fontFamily: 'Arial, sans-serif',
            fontSize: '1rem',
            lineHeight: '1.5',
            margin: 0,
            padding: 0,
            wordBreak: 'break-word',
          }}
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
        <div className="mt-4 text-xs text-gray-400">Slug: <code>{slug}</code></div>
      </div>
    </div>
  );
}
