"use client";
import { useEffect, useState } from 'react';

type Props = {
  slug: string;
};

export default function LikeButton({ slug }: Props) {
  const storageKey = `liked-${slug}`;
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      setLiked(raw === '1');
    } catch (e) {
      // ignore
    }
  }, [storageKey]);

  function toggle(e: React.MouseEvent) {
    e.preventDefault();
    try {
      const next = !liked;
      setLiked(next);
      localStorage.setItem(storageKey, next ? '1' : '0');
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <button
      onClick={toggle}
      aria-pressed={liked}
      className={`rounded-full w-8 h-8 flex items-center justify-center bg-transparent transition-colors ${liked ? 'text-red-500' : 'text-white/90'}`}
    >
      {liked ? '♥' : '♡'}
    </button>
  );
}
