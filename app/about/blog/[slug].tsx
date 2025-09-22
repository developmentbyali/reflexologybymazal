import { useRouter } from 'next/router';

// Demo post data
const posts: Record<string, any> = {
  "do-reflexology-socks-work": {
    title: "Do Reflexology Socks Work?",
    date: "Aug 23",
    readTime: "6 min read",
    image: "/images/reflexology-socks.jpg",
    content: `Reflexology socks promise a surprising perk: the science of reflexology, without touching a human body. What do they actually do, and what does the latest research say? Read on for a full breakdown...\n\n## What Are Reflexology Socks?\n... (content continues)`
  }
};

export default function BlogPostPage() {
  const router = useRouter();
  const { slug } = router.query;
  const post = posts[slug as string];
  if (!post) return <div className="min-h-screen flex items-center justify-center">Post not found.</div>;
  return (
    <div className="min-h-screen w-full bg-white px-4 py-10 flex flex-col items-center">
      <div className="max-w-2xl w-full bg-white rounded-lg shadow p-8">
        <div className="mb-4 text-gray-500 text-sm">{post.date} • {post.readTime}</div>
        <h1 className="font-cinzel text-3xl text-[#1a4150] mb-6">{post.title}</h1>
        <img src={post.image} alt={post.title} className="w-full h-64 object-cover rounded mb-6" />
        <div className="prose prose-lg text-gray-800">
          {/* Render markdown content here in real app */}
          {post.content}
        </div>
      </div>
    </div>
  );
}
