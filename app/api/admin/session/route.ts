import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'changeme';

export async function GET(request: Request) {
  try {
    const cookieHeader = request.headers.get('cookie') || '';
    const m = cookieHeader.match(/adminToken=([^;]+)/);
    const token = m ? decodeURIComponent(m[1]) : null;
    if (!token) return NextResponse.json({ authenticated: false }, { status: 401 });
    const payload: any = jwt.verify(token, JWT_SECRET);
    return NextResponse.json({ authenticated: true, user: { email: payload.email, name: payload.name } });
  } catch (err) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
}
