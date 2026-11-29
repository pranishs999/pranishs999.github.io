# Portfolio SEO and AI-discovery report

**Target:** https://pranishs999.github.io/  
**Review date:** 2026-11-29  
**Scope:** Repository-level implementation review. This is not a live crawler audit or a ranking guarantee.

## Implemented

- One canonical HTTPS URL and consistent Open Graph/Twitter preview metadata.
- Descriptive title and natural-language page description focused on the real portfolio topics.
- Person, WebSite, and ProfilePage JSON-LD with the existing public identity, location, contact, social profiles, and areas of work.
- `robots.txt` and an XML sitemap.
- `llms.txt` with a concise, status-aware description of the person and selected projects.
- Semantic headings, section IDs, accessible navigation labels, and existing descriptive project content.
- No fabricated testimonials, client logos, credentials, review ratings, or project launch claims.

## Technical and content risks to monitor

1. Verify GitHub Pages deployment and confirm the canonical URL returns HTTP 200.
2. Test the live page in Google Search Console and Bing Webmaster Tools; submit the sitemap.
3. Validate JSON-LD with Schema.org Validator / Google Rich Results Test. A valid Person/ProfilePage graph does not guarantee a rich result.
4. Check mobile Core Web Vitals on real devices. The Three.js hero now caps rendering at 30 FPS, limits pixel ratio, disables antialiasing, and reduces particle count; measure before further tuning.
5. Confirm all project descriptions, dates, and status labels against current public facts. Keep research and prototypes clearly labelled.
6. Add a proper social preview image (1200×630) if a dedicated share graphic is created. The existing portrait is used for now.
7. Avoid keyword stuffing and generated filler. Keep the portfolio's first-hand project detail, outcomes, repository links, and authorship clear.

## AI-search readiness

The `llms.txt` file is supplemental context, not a standardized guarantee that AI crawlers will read or cite the site. Clear visible page content, consistent identity data, crawlability, reputable references, and accurate project documentation remain more important. Do not block legitimate search crawlers unless there is a deliberate policy reason.

## Not verified in this repository review

- Live indexing, search ranking, AI citations, Core Web Vitals, or accessibility scores.
- Hosting-level security response headers.
- The production Supabase project's actual RLS state, administrator roster, authentication settings, or storage policies.
- Third-party CDN availability.
