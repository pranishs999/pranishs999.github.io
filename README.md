# Pranish Shrestha — Portfolio

A static portfolio built with HTML, CSS and JavaScript. It presents selected software projects, research, education, experience and contact information.

Live site: https://pranishs999.github.io/

## Featured work

- **ALDRA** — compact query-domain prediction research. Current scope: classify queries into Mathematics, Science, Computer Science or General and return a confidence score. Research in progress. [Repository](https://github.com/pranishs999/Aldra-tracker)
- **Bakaiya Krishi Saathi** — Nepali-first agricultural information app for Bakaiya farmers, with a separate Django content-management system. Android and CMS prototypes. [Android app](https://github.com/pranishs999/KrishiSaathi) · [Admin CMS](https://github.com/pranishs999/BKS-CMS)
- **JMOX** — cross-platform academic and mathematics programme management system. Prototype repository. [Repository](https://github.com/pranishs999/JMOX)
- **Remote Server Web** — self-hosted private file-sharing application for a small team. Prototype repository. [Repository](https://github.com/pranishs999/Remote_server_web)

The portfolio deliberately features a small selection. Other repositories remain available from the GitHub profile but are not presented as current flagship work.

## Implementation

- Static HTML, CSS and vanilla JavaScript. No build step is required for the public site.
- Responsive layout, project filtering, reduced-motion support and an animated monochrome portrait rendered from the existing profile photograph.
- Project status labels distinguish research in progress from prototypes; a prototype is not represented as a released product.

## Administration

The `admin/` directory contains a separate React + Vite content-management app. Supabase is used for authentication and content storage. It is not required to serve the public static site.

To configure the admin app:
1. Create a Supabase project and apply the SQL migration in `supabase/migrations/`.
2. Configure the first admin user and the `admin_users` access table.
3. Copy `admin/.env.example` to `admin/.env.local` and set the Supabase URL and anon key.
4. Run `npm install` and `npm run dev` inside `admin/`.

Never place a Supabase service-role key in browser code.

## Deployment

The public site is configured for GitHub Pages at `https://pranishs999.github.io/`. The admin app is separate and requires its own deployment and environment variables.
