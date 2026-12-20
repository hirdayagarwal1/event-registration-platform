# Gather — Event Registration Platform

A polished Next.js starter for a private-link event registration platform.

## Included layout
- Admin dashboard
- Event list and event creation / form builder
- Registrants table
- Central people directory
- Branding, email and security settings screens
- Public event registration page (`/e/[slug]`) with confirmation state
- Responsive desktop and mobile styling

## Run locally
1. Install Node.js 20 or later.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open http://localhost:3000.

## Deploy to Netlify
1. Push this project to a Git repository.
2. Import the repository in Netlify.
3. Netlify should detect Next.js automatically.
4. Add environment variables from `.env.example` when backend integration is implemented.
5. Deploy.

## Important implementation status
This delivery is the complete front-end layout and interaction prototype. The screens use illustrative demo data. The registration form currently demonstrates client-side validation and a success state; it does not yet persist records to Supabase or send Brevo emails. Those production integrations require your Supabase project URL/keys, database schema and Brevo sender/API credentials. Never expose service-role keys or Brevo API keys in browser code.

## Recommended production additions
- Supabase Auth for administrator sign-in
- PostgreSQL schema and Row Level Security policies
- Netlify serverless functions for registration writes and Brevo API calls
- Supabase Storage for brand logos and event banners
- Server-side duplicate registration checks and rate limiting
- CAPTCHA / bot protection and privacy/consent text
