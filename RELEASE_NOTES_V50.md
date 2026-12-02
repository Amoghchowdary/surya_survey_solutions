# Surya Survey Solutions — V50 Brand, SEO & Performance Production

## Brand consistency
- Standardized the browser favicon, PWA icons, header logo, footer logo and Organization schema to the same approved Surya Survey Solutions circular emblem.
- Added a new stable search/browser favicon URL: `/surya-brand-icon.png`.
- Replaced the 986 KB header logo download with a 31 KB 128 px display asset derived from the exact same master emblem.

## SEO and crawlability
- Explicitly allows Googlebot and Googlebot-Image in robots.txt.
- Keeps the canonical sitemap index at `https://www.suryasurveysolutions.in/sitemap.xml`.
- Updated sitemap lastmod values to 2026-12-02.
- Updated image sitemap and Organization schema to use the canonical brand mark.
- Retains page-specific titles, descriptions and absolute canonical URLs for Home, About, Services, Projects, Gallery, Careers and Contact.
- Retains llms.txt, llms-full.txt, image/video/page sitemaps, custom 404 and security discovery files.
- Enables static prerendering/link crawling in TanStack Start in addition to SPA fallback behavior.

## Performance
- Desktop hero candidates capped at 1920/2560 instead of allowing 4K/8K selection.
- 1920 and 2560 hero images recompressed.
- Tablet hero reduced from 664,202 bytes to 276,306 bytes.
- Mobile hero reduced from 297,432 bytes to 118,340 bytes and reused as the mobile fallback/stage asset.
- 6.68 MB homepage drone video is no longer requested during initial load; it is attached only when the section approaches the viewport.
- Project/gallery videos use `preload="none"`.
- Client logos and equipment carousel imagery use lazy loading and async decoding.
- Below-the-fold sections use `content-visibility:auto` where supported.
- Critical head content is emitted before the asynchronous GTM request.

## Preserved
- GTM-T9D7NMCG
- www.suryasurveysolutions.in custom domain
- Original approved site content/design and project media
