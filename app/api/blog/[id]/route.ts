import { NextResponse } from 'next/server';
import prisma from '../../../../lib/prisma';
import jwt from 'jsonwebtoken';
import { normalizeSlug } from '../../../../lib/slug';

const JWT_SECRET = process.env.JWT_SECRET || 'changeme';

function authorize(request: Request) {
  const auth = request.headers.get('authorization') || '';
  const match = auth.match(/^Bearer (.+)$/);
  let token = match ? match[1] : null;
  if (!token) {
    const cookieHeader = request.headers.get('cookie') || '';
    const m = cookieHeader.match(/adminToken=([^;]+)/);
    token = m ? decodeURIComponent(m[1]) : null;
  }
  if (!token) return false;
  try {
    jwt.verify(token, JWT_SECRET);
    return true;
  } catch (e) {
    return false;
  }
}

// GET a single blog post by id
export async function GET(
  request: Request,
  { params }: any
) {
  if (!authorize(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const post = await prisma.blogPost.findUnique({ where: { id: Number(params.id) } });
  if (!post) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(post);
}

// PUT update a blog post by id
export async function PUT(
  request: Request,
  { params }: any
) {
  if (!authorize(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const data = await request.json();

  // Normalize slug and ensure uniqueness (exclude current post)
  let slug = data.slug ? normalizeSlug(data.slug) : normalizeSlug(data.title || '');
  let uniqueSlug = slug;
  let counter = 1;
  while (true) {
    const existing = await prisma.blogPost.findUnique({ where: { slug: uniqueSlug } });
    if (!existing || existing.id === Number(params.id)) break;
    uniqueSlug = `${slug}-${counter++}`;
  }

  const post = await prisma.blogPost.update({
    where: { id: Number(params.id) },
    data: {
      title: data.title,
      content: data.content,
      slug: uniqueSlug,
      imageUrl: data.imageUrl || null,
    },
  });
  return NextResponse.json(post);
}

// DELETE a blog post by id
export async function DELETE(
  request: Request,
  { params }: any
) {
  if (!authorize(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await prisma.blogPost.delete({ where: { id: Number(params.id) } });
  return NextResponse.json({ success: true });
}
