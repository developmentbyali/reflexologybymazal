"use client";
import { useEffect, useState } from 'react';

export default function ShareActions({ slug, title }: { slug: string; title?: string }) {
  const [url, setUrl] = useState('');

  useEffect(() => {
    try {
      setUrl(window.location.origin + `/about/blog/${slug}`);
    } catch (e) {
      // ignore during SSR
    }
  }, [slug]);

  if (!url) return null;

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title || '');

  return (
    <div className="mt-6 border-t pt-4 flex items-center justify-between">
      <div className="flex items-center gap-4 text-gray-600">
        <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} target="_blank" rel="noreferrer" className="hover:text-black"> 
          <span className="sr-only">Share on Facebook</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M22 12a10 10 0 10-11.6 9.9v-7H8.9v-3h1.5V9.2c0-1.5.9-2.4 2.3-2.4.7 0 1.4.1 1.4.1v1.6h-.8c-.8 0-1 0-1 1v1.2h1.7l-.3 3h-1.4v7A10 10 0 0022 12z" />
          </svg>
        </a>

        <a href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`} target="_blank" rel="noreferrer" className="hover:text-black">
          <span className="sr-only">Share on X</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.28 4.28 0 001.88-2.37 8.56 8.56 0 01-2.72 1.04 4.25 4.25 0 00-7.24 3.88A12.06 12.06 0 013 4.8a4.25 4.25 0 001.32 5.67c-.66-.02-1.28-.2-1.82-.5v.05a4.25 4.25 0 003.41 4.17c-.5.14-1.02.17-1.56.06a4.26 4.26 0 003.98 2.96A8.52 8.52 0 012 19.54a12.04 12.04 0 006.53 1.92c7.84 0 12.13-6.5 12.13-12.13v-.55A8.7 8.7 0 0024 6.56a8.36 8.36 0 01-2.4.66z" />
          </svg>
        </a>

        <a href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}`} target="_blank" rel="noreferrer" className="hover:text-black">
          <span className="sr-only">Share on LinkedIn</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M4.98 3.5a2.5 2.5 0 11-.01 0zM3 6h4v12H3zM8 6h3.8v1.7h.1c.5-.9 1.7-1.8 3.5-1.8C19.8 5.9 21 8 21 11.3V18h-4v-5.6c0-1.3 0-2.9-1.8-2.9-1.8 0-2.1 1.4-2.1 2.8V18H8V6z" />
          </svg>
        </a>
      </div>

      <div>
        {/* placeholder for alignment: the LikeButton will be rendered by the page to the right */}
      </div>
    </div>
  );
}
