# MAR.tech Angular

The mobile-first Angular site serves English at `/`, `/knx`, and `/zigbee` and Arabic at `/ar`, `/ar/knx`, and `/ar/zigbee`. The language switch links to the same page in the other language. The site respects the system's reduced-motion preference, and selecting a scene keeps the tour on that scene.

## Build and run

```powershell
npm ci
npm run build
npm run test:seo
npm run preview
```

The preview serves the production build at `http://127.0.0.1:4300`. Angular builds into `dist/martech-angular/browser`.

For local development with live reload, run `npm start` and open `http://localhost:4200`.

## Search and deployment

`npm run build` prerenders all six pages, writes `robots.txt` and `sitemap.xml`, and prepares the static files for clean URLs on Vercel. The production origin defaults to `https://martecheg.com` for canonical URLs, language alternates, social previews, structured data, and the sitemap. If Vercel already defines `MARTECH_SITE_URL` for Production, set it to `https://martecheg.com` or remove the override to use the default. Once HTTPS is active on the primary domain, redirect the previous public host to it.

`npm run test:seo` checks the built HTML, localized links, indexing files, preview assets, and HTTP status codes. Run it with the same `MARTECH_SITE_URL` as the build. After publishing, verify the public domain in Google Search Console, submit `/sitemap.xml`, and inspect the English and Arabic home pages plus the protocol pages. Review impressions and clicks for branded and service queries over time.

The site identifies MAR.tech as the provider of smart home services in Egypt. A Google Business Profile requires the company’s confirmed public details and account access. Use the real service areas and contact information when completing or verifying that profile.

## Consultations

The Angular form sends requests directly to EmailJS using the public key, service ID, and template ID configured in `src/app/app.ts`. Set the recipient in the EmailJS template. The template receives `name`, `phone`, `projectType`, `projectStage`, `location`, and `inquiry`.

If the EmailJS domain allowlist is enabled, add the origins you use, such as `http://localhost:4200` for development and `https://martecheg.com` for production.

## Artwork

The site uses optimized renders of the custom MAR.tech pavilion, including separately rendered roof, walls, and wiring layers. `tools/prepare-art.py` regenerates assets from the design folder with Python, Pillow, and NumPy.
