# Cloudflare production release — 2026-12-09

- User-authorized consolidated upload using npm run deploy:public.
- Project: hanxing-capacitor-preview; Production / main.
- Deployment: 9abdf43c-37ff-487f-ba60-b0fa4c4286d3.
- Public origin: https://www.hanxingcapacitor.com.
- Existing Astro, localization, Markdown integrity, Access and isolated Pages/D1 checks passed. Production backend health and unauthenticated admin protection passed.
- Live audit: 144 pages, 408 links/images, 22 migration routes; 0 errors. Existing title-length and legacy Arabic redirect warnings retained.
- All 32 imported English/Spanish article pages match the current build body; 180 FAQ questions across both languages, each article with 3 or 4 total photographs.
- sitemap.xml: 144 URLs. sitemap-images.xml: 144 URLs / 210 image references. Sitemap index, robots.txt and llms.txt return 200 and match the build.
- Googlebot and GPTBot article requests return 200. Preview noindex and Access callback exclusions verified.
- No GSC submission or request was performed in this release.
- Evidence: .qa/cloudflare-upload-20261209-release.json; .qa/cloudflare-upload-20261209-verification.json; .qa/public-release-latest.json; .qa/cloudflare-upload-20261209.log.
