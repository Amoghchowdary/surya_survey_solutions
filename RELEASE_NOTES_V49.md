# Surya Survey Solutions — V49

## Google Tag Manager integration
- Added Google Tag Manager container `GTM-T9D7NMCG` globally in the root document head.
- Uses Google's current supported head-only GTM web-container snippet.
- Loads once for the entire TanStack/React application rather than duplicating the snippet per route.
- Added a GitHub Pages production assertion that verifies the GTM container ID exists in the generated `index.html` before deployment.
- Preserves all V48 production-hardening, SEO, favicon, sitemap, LLM, custom 404, custom-domain and crawler configuration.
