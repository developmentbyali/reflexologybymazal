import { NextResponse } from 'next/server';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

const REGION = process.env.AWS_REGION;
const BUCKET = process.env.AWS_BUCKET;

export async function POST(request: Request) {
  if (!REGION || !BUCKET) {
    console.error('Missing AWS_REGION or AWS_BUCKET env vars');
    return NextResponse.json({ error: 'AWS_REGION and AWS_BUCKET environment variables are required for uploads' }, { status: 500 });
  }

  // Create S3 client after validating env
  const s3Client = new S3Client({ region: REGION });

  try {
    const body = await request.json();
    const { filename, contentType } = body;
    if (!filename) return NextResponse.json({ error: 'filename required' }, { status: 400 });
    const key = `uploads/${Date.now()}-${filename}`;
    const command = new PutObjectCommand({ Bucket: BUCKET, Key: key, ContentType: contentType || 'application/octet-stream' });
    const signedUrl = await getSignedUrl(s3Client, command, { expiresIn: 60 * 5 }); // 5 minutes

    // Public URL (assuming bucket is publicly readable or served via CDN)
    const publicUrl = `https://${BUCKET}.s3.${REGION}.amazonaws.com/${key}`;

    return NextResponse.json({ uploadUrl: signedUrl, publicUrl });
  } catch (err: any) {
    console.error('Error creating presigned url', err);
    return NextResponse.json({ error: err?.message || 'failed' }, { status: 500 });
  }
}
