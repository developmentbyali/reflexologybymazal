import fs from 'fs/promises';
import path from 'path';
import matter from 'gray-matter';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import Link from 'next/link';
import prisma from '../../../../lib/prisma';
import LikeButtonWrapper from '../../../components/LikeButtonWrapper';
import ShareActions from '../../../components/ShareActions';

// Small helper: ensure anchors in pre-rendered HTML include `special-link` class
function addSpecialLinkClassToHtml(html: string) {
  if (!html) return html;
  try {
    // Add class to <a ...> tags that don't already have class or append to existing class
    return html.replace(/<a([^>]*?)>/g, (match, attrs) => {
      let result = match;
      if (/class=/.test(attrs)) {
        result = `<a${attrs.replace(/class=(['"])(.*?)\1/, (m: string, q: string, cls: string) => `class=${q}${cls} special-link${q}`)}>`;
      } else {
        result = `<a${attrs} class="special-link">`;
      }
      // Ensure links open in a new tab safely
      if (!/target=/.test(result)) {
        result = result.replace(/<a/, '<a target="_blank"');
      }
      if (!/rel=/.test(result)) {
        result = result.replace(/<a([^>]*?)>/, (m) => m.replace(/<a/, '<a rel="noopener noreferrer"'));
      }
      return result;
    });
  } catch (e) {
    return html;
  }
}

// When exporting a fully static site (output: 'export'), Next needs
// generateStaticParams() for dynamic routes so it can pre-render them.
export async function generateStaticParams() {
  try {
    const postsDir = path.join(process.cwd(), 'app', 'about', 'blog', 'posts');
    const files = await fs.readdir(postsDir);
    const slugs = files
      .filter((f) => f.endsWith('.mdx'))
      .map((f) => f.replace(/\.mdx$/, ''));

    return slugs.map((s) => ({ slug: s }));
  } catch (err) {
    // If filesystem not available at build time, return empty to avoid build crash
    return [];
  }
}

export default async function BlogPostPage({ params }: any) {
  // Next.js may give `params` as an async object in some environments; await to be safe
  const resolvedParams = await params;
  const rawSlug = (resolvedParams && resolvedParams.slug) ? resolvedParams.slug : '';
  const slug = decodeURIComponent(rawSlug).toLowerCase().replace(/\s+/g, '-');

  // Fetch a few recent posts. Try Prisma first; if the DB is unreachable or empty, fall back to local MDX files.
  let recentPosts: Array<any> = [];
  try {
    recentPosts = await prisma.blogPost.findMany({
      where: { slug: { not: slug } },
      orderBy: { createdAt: 'desc' },
      take: 3,
      select: { slug: true, title: true, imageUrl: true, createdAt: true },
    });
  } catch (dbErr) {
    console.error('[BlogPostPage] Prisma error:', dbErr);
    recentPosts = [];
  }

  // If Prisma returned nothing (or threw), fallback to reading local MDX posts
  if (!recentPosts || recentPosts.length === 0) {
    try {
      const postsDir = path.join(process.cwd(), 'app', 'about', 'blog', 'posts');
      const files = await fs.readdir(postsDir);
      const posts = [] as any[];
      for (const f of files) {
        if (!f.endsWith('.mdx')) continue;
        const slugFromFile = f.replace(/\.mdx$/, '');
        if (slugFromFile === slug) continue; // exclude current
        try {
          const raw = await fs.readFile(path.join(postsDir, f), 'utf8');
          const { data } = matter(raw);
          posts.push({
            slug: slugFromFile,
            title: data.title || slugFromFile,
            imageUrl: data.image || null,
            createdAt: data.date ? new Date(data.date) : new Date(0),
          });
        } catch (inner) {
          // ignore malformed files
        }
      }
      posts.sort((a, b) => (b.createdAt as Date).getTime() - (a.createdAt as Date).getTime());
      recentPosts = posts.slice(0, 3);
    } catch (fsErr) {
      recentPosts = [];
    }
  }

  // Try to find a filesystem MDX post first
  const postPath = path.join(process.cwd(), 'app', 'about', 'blog', 'posts', `${slug}.mdx`);
  try {
    const raw = await fs.readFile(postPath, 'utf8');
    const { data, content } = matter(raw);
    return (
      <>
      <div className="min-h-screen w-full bg-white px-4 py-10 flex flex-col items-center">
  <div className="max-w-[940px] w-full bg-white rounded-lg shadow p-[95px]">
          {data.date ? <div className="mb-4 text-gray-500 text-sm">{new Date(data.date).toISOString().split('T')[0]}</div> : null}
          <h1 className="font-cinzel text-[#1a4150] mb-6" style={{ fontSize: '40px' }}>{data.title}</h1>
          {data.image ? <img src={data.image} alt={data.title} className="w-full h-[500px] object-cover rounded mb-6" /> : null}
          <div className="prose prose-base max-w-none text-gray-900 post-content" style={{ margin: 0, padding: 0 }}>
            {/* Render markdown content server-side.
                rehypeRaw allows embedding simple raw HTML blocks in markdown,
                and rehypeSanitize sanitizes the parsed HTML to avoid unsafe content.
                We extend the default schema to allow className on all elements so
                author-supplied classes (like key-takeaways) are preserved. */}
            {
              // extend default schema to allow className on all elements
            }
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[
                rehypeRaw,
                [
                  rehypeSanitize,
                  {
                    ...defaultSchema,
                    attributes: {
                      ...((defaultSchema && defaultSchema.attributes) || {}),
                      '*': [
                        ...(((defaultSchema && defaultSchema.attributes && defaultSchema.attributes['*']) as any) || []),
                        'className',
                        'class'
                      ]
                    }
                  }
                ]
              ]}
              components={{
                ul: ({ node, children, ...props }: any) => (
                  <ul className="key-takeaways" {...props}>{children}</ul>
                ),
                a: ({ node, href, children, ...props }: any) => {
                  // Force a predictable class and inline style so our link is visible even
                  // if some global stylesheet strips anchor styles or uses higher specificity.
                  const baseStyle: React.CSSProperties = {
                    color: '#4a6d7e',
                    fontWeight: 500,
                    display: 'inline-block',
                    textDecoration: 'underline'
                  };
                  return (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={(props && props.className) ? props.className + ' special-link' : 'special-link'}
                      style={{ ...(props && props.style ? props.style : {}), ...baseStyle }}
                      {...props}
                    >
                      {children}
                    </a>
                  );
                }
              }}
            >
              {content}
            </ReactMarkdown>
          </div>
            {/* Share actions and like button */}
            <div className="max-w-[940px] w-full">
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
      {/* Recent posts */}
      {recentPosts && recentPosts.length > 0 ? (
        <div className="max-w-[1100px] w-full mt-10 mx-auto px-4 recent-posts">
          <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-sans text-[#1a4150]" style={{ fontSize: '18px' }}>Recent posts</h3>
            <Link href="/about/blog"><span className="text-sm text-gray-500">See All</span></Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentPosts.map((r: any) => (
              <Link key={r.slug} href={`/about/blog/${r.slug}`} className="card">
                {r.imageUrl ? <img src={r.imageUrl} alt={r.title} /> : <div style={{height:180,background:'#f3f3f3'}}/>}
                <div className="card-body">
                  <div>
                    <div className="title">{r.title}</div>
                    <div className="divider" />
                  </div>
                  <div className="meta">
                    <div className="date">{new Date(r.createdAt).toISOString().split('T')[0]}</div>
                    <div className="like">♡</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ) : null}
      {/* Comments section */}
      <div className="max-w-[1100px] w-full mt-12 mx-auto px-4">
        <div className="comments-card">
          <h3 className="comments-title">Comments</h3>
          <div className="comments-divider" />
          <div className="comments-body">
            <textarea className="comments-textarea" placeholder="Write a comment..."></textarea>
            <div className="comments-icons">
              <div className="icons-left">
                <button className="icon-btn" aria-label="emoji" title="Insert emoji">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="9" stroke="#6b7280" strokeWidth="1.2" fill="none"/><path d="M8.5 10.5C9.32843 10.5 10 9.82843 10 9C10 8.17157 9.32843 7.5 8.5 7.5C7.67157 7.5 7 8.17157 7 9C7 9.82843 7.67157 10.5 8.5 10.5Z" fill="#6b7280"/><path d="M15.5 10.5C16.3284 10.5 17 9.82843 17 9C17 8.17157 16.3284 7.5 15.5 7.5C14.6716 7.5 14 8.17157 14 9C14 9.82843 14.6716 10.5 15.5 10.5Z" fill="#6b7280"/><path d="M8 15C9.33333 16.3333 14.6667 16.3333 16 15" stroke="#6b7280" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
                <button className="icon-btn" aria-label="image" title="Insert image">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="5" width="18" height="14" rx="2" stroke="#6b7280" strokeWidth="1.2" fill="none"/><path d="M8 12l2.5 3 3-4 4 6" stroke="#6b7280" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
                <button className="icon-btn" aria-label="video" title="Insert video">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="6" width="14" height="12" rx="2" stroke="#6b7280" strokeWidth="1.2" fill="none"/><path d="M22 8v8l-6-4 6-4z" fill="#6b7280"/></svg>
                </button>
                <button className="icon-btn" aria-label="attach" title="Attach file">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 13v6a3 3 0 0 1-3 3H9a5 5 0 0 1-5-5V7a3 3 0 0 1 3-3h6" stroke="#6b7280" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 3v6" stroke="#6b7280" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
              </div>
            </div>
            <div className="comments-footer">
              <div className="login-note">Log in to publish as a member</div>
              <div className="footer-actions">
                <button className="btn-link">Cancel</button>
                <button className="btn-primary">Publish</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      </>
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
  <div className="max-w-[940px] w-full bg-white rounded-lg shadow p-[60px]">
        <div className="mb-4 text-gray-500 text-sm">{post.createdAt.toISOString().split('T')[0]}</div>
  <h1 className="font-cinzel text-[#1a4150] mb-6" style={{ fontSize: '40px' }}>{post.title}</h1>
  {post.imageUrl ? <img src={post.imageUrl} alt={post.title} className="w-full h-[500px] object-cover rounded mb-6" /> : null}
        <div
          className="prose prose-base max-w-none text-gray-900 post-content"
          style={{ margin: 0, padding: 0 }}
          dangerouslySetInnerHTML={{ __html: addSpecialLinkClassToHtml(post.content) }}
        />
        <div className="mt-4 text-xs text-gray-400">Slug: <code>{slug}</code></div>
        {/* Recent posts (fallback) */}
        {recentPosts && recentPosts.length > 0 ? (
          <div className="max-w-[940px] w-full mt-10">
            <h3 className="text-2xl font-sans text-[#1a4150] mb-4" style={{ fontSize: '18px' }}>Recent posts</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recentPosts.map((r: any) => (
                <Link key={r.slug} href={`/about/blog/${r.slug}`} className="flex items-center gap-4 p-4 bg-gray-50 rounded hover:shadow">
                  {r.imageUrl ? <img src={r.imageUrl} alt={r.title} className="w-28 h-20 object-cover rounded" /> : null}
                  <div>
                    <div className="text-sm text-gray-500">{new Date(r.createdAt).toISOString().split('T')[0]}</div>
                    <div className="font-medium text-gray-800">{r.title}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
