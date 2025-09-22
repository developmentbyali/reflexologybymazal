This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Deployment and secrets

This project requires several environment variables in production. Set them in Vercel or your CI provider as secrets.

- `DATABASE_URL` - your MySQL connection string.
- `JWT_SECRET` - a strong secret for signing admin JWTs (do not use `changeme` in production).
- `AWS_REGION`, `AWS_BUCKET`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` - optional, required if you want to use the S3 presigned upload endpoint.

For GitHub Actions, add at least `DATABASE_URL` and `JWT_SECRET` to repository secrets. The included workflow will run `npm ci` and `npm run build`.

To seed the initial admin user into the database (single-admin policy):

1. Ensure `DATABASE_URL` is set and points to your DB.
2. Run `npx prisma generate`.
3. Run migrations (if any): `npx prisma migrate deploy` or `npx prisma migrate dev` for local dev.
4. Run `npm run prisma:seed` to insert the first admin from `adminUsers.json` into the DB.

If you prefer not to seed a real MySQL database, you can temporarily configure a local SQLite datasource in `prisma/schema.prisma` for development and run the seed script against it.

