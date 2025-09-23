"use client";
import LikeButton from './LikeButton';

export default function LikeButtonWrapper({ slug }: { slug: string }) {
  return <LikeButton slug={slug} />;
}
