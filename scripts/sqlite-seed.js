// sqlite-seed.js — safe local seed using a temporary sqlite prisma schema
const { execSync } = require('child_process');
const path = require('path');

const root = process.cwd();
const prismaSchema = path.join(root, 'prisma', 'schema.sqlite.prisma');

try {
  console.log('Generating Prisma client for sqlite schema...');
  execSync(`npx prisma generate --schema=${prismaSchema}`, { stdio: 'inherit' });

  console.log('Applying migrations (push) to sqlite dev.db...');
  execSync(`npx prisma db push --schema=${prismaSchema}`, { stdio: 'inherit' });

  console.log('Running seed (using prisma/seed.ts) against sqlite...');
  // Use ts-node to run prisma/seed.ts with NODE_PATH pointing to generated client
  execSync(`node -e "require('ts-node/register'); require('./prisma/seed.ts')"`, { stdio: 'inherit' });

  console.log('SQLite seed complete.');
} catch (err) {
  console.error('SQLite seed failed:', err);
  process.exit(1);
}
