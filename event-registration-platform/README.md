# Gather — Event Registration Platform (Supabase connected)

This version replaces the front-end demo data with Supabase queries.

## Netlify environment variables
Set these in Netlify for **All scopes** and all deploy contexts:
- `NEXT_PUBLIC_SUPABASE_URL` — your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — your Supabase publishable key (`sb_publishable_...`)

These two values are intended to be available in browser code. Never add a Supabase secret/service-role key to a `NEXT_PUBLIC_` variable or to this project.

## Expected database structure
This code uses the tables from the SQL setup already discussed:
- `profiles`: `id`, `full_name`, `role` (administrator role value: `admin`)
- `events`: `id`, `title`, `slug`, `description`, `event_date`, `start_time`, `venue`, `status`, `max_registrations`, `created_at`
- `custom_questions`: `id`, `event_id`, `question`, `field_type`, `options`, `is_required`, `is_active`, `display_order`
- `registrations`: `id`, `event_id`, `full_name`, `phone`, `email`, `status`, `created_at`
- `registration_answers`: `id`, `registration_id`, `question_id`, `answer`

Foreign keys should connect `events.id` to `registrations.event_id`, `events.id` to `custom_questions.event_id`, `registrations.id` to `registration_answers.registration_id`, and `custom_questions.id` to `registration_answers.question_id`.

If your existing SQL schema uses different column names, do not guess or rename columns in the dashboard; share the exact SQL error and we can align the code.

## Required Supabase access rules
The database must have Row Level Security enabled. Policies should allow:
- Anonymous visitors to read only published events and their active custom questions.
- Anonymous visitors to insert registrations and their answers, but not read registrations.
- Authenticated users with an admin row in `profiles` to read and manage events, questions, registrations and answers.
- Admin profile lookup for the signed-in user.

The public page uses the publishable key. RLS is the security boundary; never expose the service-role/secret key.

## Administrator sign-in
1. Create the administrator under Supabase → Authentication → Users.
2. Ensure that user's UUID has a matching `profiles` row with `role = 'admin'`.
3. Open `/login` on your Netlify site and sign in with that account.

## What is connected
- Admin authentication and admin-role check
- Events list and event creation
- Custom registration questions (short text, long text, single choice, dropdown)
- Public event page at `/e/<slug>`
- Registration and custom-answer inserts
- Dashboard statistics, registrants list, people directory and CSV export

## Not yet included
- Brevo confirmation emails (requires a Brevo API key and verified sender; it must be called server-side)
- Image/banner/logo uploads
- Duplicate-registration prevention, CAPTCHA/rate limiting, and a hardened transactional registration endpoint
- Editing/deleting existing events and advanced filtering/reporting

## Deploy
Upload the contents of this folder to the existing GitHub repository folder used as Netlify's base directory, then trigger a Netlify deploy. No local Node.js installation is needed when using GitHub's web interface.
