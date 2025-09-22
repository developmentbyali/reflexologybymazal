import { NextResponse } from 'next/server';
import prisma from '../../../lib/prisma';
import jwt from 'jsonwebtoken';
import { normalizeSlug } from '../../../lib/slug';

const JWT_SECRET = process.env.JWT_SECRET || 'changeme';

function authorize(request: Request) {
  // Check Authorization header first
  const auth = request.headers.get('authorization') || '';
  const match = auth.match(/^Bearer (.+)$/);
  let token = match ? match[1] : null;
  // If no header token, try cookie (server-side request cookies)
  if (!token) {
    try {
      // request.headers doesn't expose cookies directly in this context; use 'cookie' header
      const cookieHeader = request.headers.get('cookie') || '';
      const m = cookieHeader.match(/adminToken=([^;]+)/);
      token = m ? decodeURIComponent(m[1]) : null;
    } catch (e) {
      token = null;
    }
  }
  if (!token) return false;
  try {
    jwt.verify(token, JWT_SECRET);
    return true;
  } catch (e) {
    return false;
  }
}

// GET all blog posts
export async function GET(request: Request) {
  if (!authorize(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const posts = await prisma.blogPost.findMany({ orderBy: { createdAt: 'desc' } });
  return NextResponse.json(posts);
}

// POST create a new blog post
export async function POST(request: Request) {
  if (!authorize(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const data = await request.json();
    // Normalize slug; generate from title if not provided
    let slug = data.slug ? normalizeSlug(data.slug) : normalizeSlug(data.title || '');

    // Ensure uniqueness by appending suffix if needed
    let uniqueSlug = slug;
    let counter = 1;
    while (await prisma.blogPost.findUnique({ where: { slug: uniqueSlug } })) {
      uniqueSlug = `${slug}-${counter++}`;
    }

    const post = await prisma.blogPost.create({
      data: {
        title: data.title,
        content: data.content,
        slug: uniqueSlug,
        imageUrl: data.imageUrl || null,
      },
    });
    return NextResponse.json(post);
  } catch (err: any) {
    console.error('API /api/blog POST error:', err);
    return NextResponse.json({ error: err?.message || 'Failed to save post', details: err }, { status: 500 });
  }
}
