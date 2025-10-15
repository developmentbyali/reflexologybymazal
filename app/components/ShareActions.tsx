"use client";
import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXTwitter, faFacebookF, faLinkedinIn, } from '@fortawesome/free-brands-svg-icons';
import { faLink } from '@fortawesome/free-solid-svg-icons';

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
  <div className="mt-6 border-t pt-4 flex flex-col items-start justify-start">
  <div className="flex items-center gap-6 text-gray-600 mt-2 mb-2">
        {/* Facebook icon (FontAwesome) */}
        <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} target="_blank" rel="noreferrer" className="hover:text-black">
          <span className="sr-only">Share on Facebook</span>
          <FontAwesomeIcon icon={faFacebookF} style={{ fontSize: 18, color: '#222' }} />
        </a>
        {/* X (Twitter) icon (FontAwesome) */}
        <a href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`} target="_blank" rel="noreferrer" className="hover:text-black">
          <span className="sr-only">Share on X</span>
          <FontAwesomeIcon icon={faXTwitter} style={{ fontSize: 18, color: '#222' }} />
        </a>
        {/* LinkedIn icon (FontAwesome) */}
        <a href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}`} target="_blank" rel="noreferrer" className="hover:text-black">
          <span className="sr-only">Share on LinkedIn</span>
          <FontAwesomeIcon icon={faLinkedinIn} style={{ fontSize: 18, color: '#222' }} />
        </a>
        {/* Link icon (FontAwesome) */}
        <a href={url} target="_blank" rel="noreferrer" className="hover:text-black">
          <span className="sr-only">Copy link</span>
          <FontAwesomeIcon icon={faLink} style={{ fontSize: 18, color: '#222' }} />
        </a>
      </div>

      <div>
        {/* placeholder for alignment: the LikeButton will be rendered by the page to the right */}
      </div>
      <div className="w-full border-t mt-4" />
    </div>
  );
}
