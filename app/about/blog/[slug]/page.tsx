import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { notFound } from 'next/navigation';
import React from 'react';

interface BlogMeta {
  title: string;
  date: string;
  readTime: string;
  image: string;
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const postPath = path.join(process.cwd(), 'app/about/blog/posts', `${slug}.mdx`);
  if (!fs.existsSync(postPath)) return notFound();
  const source = fs.readFileSync(postPath, 'utf8');
  const { data, content } = matter(source);
  const meta: BlogMeta = {
    title: data.title,
    date: data.date,
    readTime: data.readTime,
    image: data.image,
  };
  return (
    <div className="min-h-screen w-full bg-white px-4 py-10 flex flex-col items-center">
      <div className="max-w-2xl w-full bg-white rounded-lg shadow p-8">
        <div className="mb-4 text-gray-500 text-sm">{meta.date} • {meta.readTime}</div>
        <h1 className="font-cinzel text-3xl text-[#1a4150] mb-6">{meta.title}</h1>
        <img src={meta.image} alt={meta.title} className="w-full h-64 object-cover rounded mb-6" />
        <div className="prose prose-lg text-gray-800">
          {/* For now, render raw markdown. For real MDX, use an MDX renderer. */}
          <pre>{content}</pre>
        </div>
      </div>
    </div>
  );
}
