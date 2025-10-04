import fs from 'fs/promises';
import path from 'path';
import matter from 'gray-matter';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize from 'rehype-sanitize';
import prisma from '../../../../lib/prisma';
import LikeButtonWrapper from '../../../components/LikeButtonWrapper';
import ShareActions from '../../../components/ShareActions';

export default async function BlogPostPage({ params }: any) {
  const rawSlug = params.slug || '';
  const slug = decodeURIComponent(rawSlug).toLowerCase().replace(/\s+/g, '-');

  // Try to find a filesystem MDX post first
  const postPath = path.join(process.cwd(), 'app', 'about', 'blog', 'posts', `${slug}.mdx`);
  try {
    const raw = await fs.readFile(postPath, 'utf8');
    const { data, content } = matter(raw);
    return (
      <div className="min-h-screen w-full bg-white px-4 py-10 flex flex-col items-center">
        <div className="max-w-2xl w-full bg-white rounded-lg shadow p-8">
          {data.date ? <div className="mb-4 text-gray-500 text-sm">{new Date(data.date).toISOString().split('T')[0]}</div> : null}
          <h1 className="font-cinzel text-3xl text-[#1a4150] mb-6">{data.title}</h1>
          {data.image ? <img src={data.image} alt={data.title} className="w-full h-64 object-cover rounded mb-6" /> : null}
          <div className="prose prose-base max-w-none text-gray-900" style={{ margin: 0, padding: 0 }}>
            {/* Render markdown content server-side.
                rehypeRaw allows embedding simple raw HTML blocks in markdown,
                and rehypeSanitize sanitizes the parsed HTML to avoid unsafe content. */}
            <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw, rehypeSanitize]}>{content}</ReactMarkdown>
          </div>
            {/* Share actions and like button */}
            <div className="max-w-2xl w-full">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  {/* client component: ShareActions */}
                  {/* @ts-ignore server->client boundary */}
                  <ShareActions slug={slug} title={data.title} />
                </div>
                <div className="ml-4">
                  {/* Client like button */}
                  {/* @ts-ignore server->client boundary */}
                  <LikeButtonWrapper slug={slug} />
                </div>
              </div>
            </div>
        </div>
      </div>
    );
  } catch (err) {
    // Not found on filesystem, fallback to DB
  }

  // Fallback: fetch from Prisma
  let post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post) {
    const candidates = await prisma.blogPost.findMany({
      where: { slug: { contains: slug } },
      orderBy: { createdAt: 'desc' },
    });
    if (candidates.length > 0) post = candidates[0];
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
          style={{ margin: 0, padding: 0 }}
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
        <div className="mt-4 text-xs text-gray-400">Slug: <code>{slug}</code></div>
      </div>
    </div>
  );
}
