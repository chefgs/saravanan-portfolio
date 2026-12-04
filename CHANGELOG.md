# Changelog

## Unreleased

### SEO foundation
- Added `robots.txt`, `sitemap.xml`, `llms.txt` and a social preview image.
- Added canonical links for the home, workshops and case study pages.
- Case study pages now have their own title, description and Article structured data.
- Person structured data now uses the `www` address, the same `@id` as gsaravanan.com, and links to it.
- Added `pnpm test` (Node's built-in test runner).

### Blog feed
- The blog section shows the six latest posts from `gsaravanan.com/feed.xml`, refreshed hourly.
- If the feed cannot be read, the previous 15 curated posts are shown and the reason is logged.

### Consulting positioning
- Page title and description now mention Fractional CTO and AI-built app security.
- Added a consulting line under the hero headline, new badges and skills, and a Consulting services tab (shown first).
- Every services tab is now in the page HTML, including hidden ones.
- Added the consulting terms and Certified Lovable Expert Partner to structured data and `llms.txt`.

### Hero and About copy
- Shortened the hero introduction.
- Rewrote the About text in a more natural voice, with HashiCorp dates matching the hero (2023–2025).
- Updated the AI Engineering Circle description in About and the community card.

### Main address
- Canonical links, sitemap, robots.txt, structured data and llms.txt now use https://gsaravanan.dev, matching the redirect set in Vercel.
