# Pranish Shrestha — Portfolio

A responsive pixel-art and 3D portfolio for Pranish Shrestha. The public site is static and requires no build step. It features a Three.js voxel island scene with a CSS fallback, a pixelated portrait generated from the existing profile photo, project search and filters, project detail dialogs, command-palette navigation, scroll progress, and reduced-motion controls.

## Admin CMS

The public portfolio is published at `https://pranishs999.github.io/`. The `admin/` directory contains a separate React + Vite administration app; it is not part of the GitHub Pages static site. Supabase provides authentication, content tables and public asset storage.

### Setup
1. Create a Supabase project and run `supabase/migrations/001_initial.sql` in the SQL Editor.
2. Create the first admin user in Supabase Authentication. Add that user's UUID to `public.admin_users` from the SQL Editor. Never expose the service-role key in the browser.
3. Copy `admin/.env.example` to `admin/.env.local` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. Run `cd admin && npm install && npm run dev`.

Published content is publicly readable. Writes are restricted by RLS to IDs in `admin_users`.

### Vercel deployment
Create two Vercel projects from this repository:
- Public site: GitHub Pages from the `main` branch, root directory `/`.
- Admin app: root directory `admin`, deployed separately on Vercel if desired.

Set the Supabase environment variables only on the admin project. The public portfolio canonical domain is `https://pranishs999.github.io/`. Supabase project setup and any separate admin deployment still require the account owner.

## Content integrity
The public redesign keeps the existing profile image and résumé. Existing education, work history and achievements are preserved. ALDRA, NIV and Bakaiya Krishi Saathi are labelled as research/prototype work. The repository did not contain original certificate images, so the redesign does not fabricate them.
