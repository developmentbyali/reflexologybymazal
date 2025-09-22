import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../../../../lib/prisma';

const JWT_SECRET = process.env.JWT_SECRET || 'changeme';

// POST: Admin login
export async function POST(request: Request) {
  const { email, password } = await request.json();

  // Only allow DB admin login
  const dbUser = await prisma.adminUser.findUnique({ where: { email } });
  if (!dbUser) {
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  }
  const valid = await bcrypt.compare(password, dbUser.password);
  if (!valid) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  const token = jwt.sign({ email: dbUser.email, name: dbUser.name }, JWT_SECRET, { expiresIn: '1d' });
  const res = NextResponse.json({ user: { email: dbUser.email, name: dbUser.name } });
  res.cookies.set('adminToken', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', path: '/', sameSite: 'lax', maxAge: 60 * 60 * 24 });
  return res;
}
