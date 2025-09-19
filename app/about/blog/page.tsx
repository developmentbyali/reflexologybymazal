

import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import matter from 'gray-matter';

interface BlogMeta {
  title: string;
  date: string;
  readTime: string;
  image: string;
  slug: string;
}

async function getPosts(): Promise<BlogMeta[]> {
  const postsDir = path.join(process.cwd(), 'app/about/blog/posts');
  const files = fs.readdirSync(postsDir);
  const posts: BlogMeta[] = files.map(file => {
    const slug = file.replace(/\.mdx$/, '');
    const filePath = path.join(postsDir, file);
    const source = fs.readFileSync(filePath, 'utf8');
    const { data } = matter(source);
    return {
      title: data.title,
      date: data.date,
      readTime: data.readTime,
      image: data.image,
      slug,
    };
  }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  return posts;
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
              <img src={post.image} alt={post.title} className="w-full h-64 object-cover" />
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
