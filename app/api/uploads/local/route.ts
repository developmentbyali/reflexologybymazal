import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  // Only allow local/dev uploads via this endpoint
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json({ error: 'Local uploads are disabled in production' }, { status: 403 });
  }

  try {
    const url = new URL(request.url);
    const filename = url.searchParams.get('filename') || `upload-${Date.now()}`;

    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    // Ensure uploads directory exists
    fs.mkdirSync(uploadsDir, { recursive: true });

    const arrayBuffer = await request.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Sanitize filename a bit
    const safeName = filename.replace(/[^a-zA-Z0-9._-]/g, '-');
    const targetName = `${Date.now()}-${safeName}`;
    const filePath = path.join(uploadsDir, targetName);

    fs.writeFileSync(filePath, buffer);

    const publicUrl = `/uploads/${targetName}`;
    return NextResponse.json({ publicUrl });
  } catch (err: any) {
    console.error('Local upload failed', err);
    return NextResponse.json({ error: err?.message || 'failed' }, { status: 500 });
  }
}
