import { PrismaClient } from '@prisma/client';
import fs from 'fs/promises';

async function main() {
  const prisma = new PrismaClient();
  try {
    const raw = await fs.readFile(process.cwd() + '/adminUsers.json', 'utf-8');
    const list = JSON.parse(raw) as Array<{ email: string; password: string; name?: string }>;
    if (!Array.isArray(list) || list.length === 0) {
      console.log('No admin users found in adminUsers.json');
      return;
    }
    // Only insert the first user (single-admin policy)
    const u = list[0];
    const existing = await prisma.adminUser.findUnique({ where: { email: u.email } });
    if (existing) {
      console.log('Admin already exists, skipping');
      return;
    }
    await prisma.adminUser.create({ data: { email: u.email, password: u.password, name: u.name || null } });
    console.log('Inserted admin user:', u.email);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
