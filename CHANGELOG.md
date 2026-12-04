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
