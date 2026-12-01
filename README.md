# STEM Girls Connect

The website for [STEM Girls Connect](https://stemgirlsconnect.org), a nonprofit that supports girls and young women in STEM through mentorship, training, advocacy, and access to opportunities.

The site uses React, TypeScript, and Vite, with Supabase for data and authentication and Vercel for hosting and API routes.

## Local development

Use Node.js 24 and npm.

```sh
npm ci
cp .env.local.example .env.local
npm run dev
```

Fill in the environment variables for your development project in `.env.local`. Keep secrets out of Git. The Vite dev server runs the frontend. Use a configured Vercel preview to test API routes.

Run `npm run check` for type checking, tests, and the production build. Vercel deploys from `main`. See the [migration notes](supabase/migrations/README.md) when setting up or updating a database.
