# Portfolio review and implementation notes

**Site:** https://pranishs999.github.io/  
**Review date:** 2026-11-29

## Current presentation

The portfolio is intentionally curated around four projects:

1. **ALDRA** — compact query-domain prediction research; active development.
2. **Bakaiya Krishi Saathi** — Android agricultural information prototype with a separate Django admin CMS.
3. **JMOX** — academic and mathematics programme management prototype; repository last updated September 2026.
4. **Remote Server Web** — private file-sharing prototype; repository last updated August 2026.

Older exercises and unrelated experiments remain in GitHub but are not featured as current flagship projects. A repository is not described as discontinued merely because it has not had a recent commit.

## Visual and content changes

- Removed game-character language, numbered character labels, collaboration banner, exaggerated project counts and decorative placeholder artwork.
- Replaced template-like copy with direct descriptions of software development, education and research.
- Added explicit project status labels and links to the relevant source repositories.
- Kept the existing personal photograph as the source for the monochrome pixel portrait.
- Increased portrait sampling resolution and cropped out the large empty sky so the face, shoulders and torso receive more of the available detail.
- Kept the portrait behind hero text and retained pointer interaction and reduced-motion support.
- Updated README and llms.txt so they no longer describe removed projects or the old 3D scene.

## Technical notes

- Public site: static HTML, CSS and vanilla JavaScript; no build step.
- The portrait is rendered in a canvas from the existing local image asset. No generic avatar or replacement portrait is used.
- Project cards are curated manually; old repository history is preserved.
- The admin application is separate from the public static site.

## Not verified

- Live browser rendering, facial likeness at desktop/mobile sizes, mobile frame rate and battery use.
- Live search indexing, AI search citations, Core Web Vitals or accessibility scores.
- Production Supabase configuration, hosting headers or separate admin deployment.

A JavaScript syntax check and static markup checks should be run before merging. Real-device visual review is still required for the portrait because syntax checks cannot tell whether a face is recognizable.