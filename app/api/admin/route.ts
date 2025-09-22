// Admin registration is disabled. Manage admin users in adminUsers.json.
import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json({ error: 'Registration disabled. Add admins to adminUsers.json.' }, { status: 403 });
}
