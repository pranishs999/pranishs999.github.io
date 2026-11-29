# Security Policy

## Supported surface

This repository publishes a static portfolio through GitHub Pages. The separate `admin/` application uses Supabase Authentication, Row Level Security (RLS), and a public asset bucket.

## Reporting a vulnerability

Please report suspected vulnerabilities privately to **pranishs999@gmail.com**. Include:
- A clear description and affected URL or file.
- Reproduction steps and impact.
- A proof of concept that does not access, alter, or expose other people's data.

Please do not publish exploit details before a fix is available.

## Security boundaries

- Never commit Supabase service-role keys, database passwords, access tokens, or private environment files.
- The browser may use only the Supabase anon/publishable key. RLS must enforce authorization.
- Only explicitly authorized user IDs in `public.admin_users` should manage CMS content.
- Public portfolio content and files in the public asset bucket are intentionally public.
- Keep dependencies updated and review changes to authentication, storage, and database policies.
- The GitHub Pages site cannot configure arbitrary HTTP response headers from repository files. The HTML CSP meta policy is defense in depth, not a replacement for host-level headers. HSTS, X-Frame-Options, Referrer-Policy, and Permissions-Policy require hosting support.

## Scope

This policy covers this repository and its portfolio/admin code. Third-party services have their own security policies.
