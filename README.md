# MAR.tech Angular

The mobile-first Angular site serves English at `/`, `/knx`, and `/zigbee` and Arabic at `/ar`, `/ar/knx`, and `/ar/zigbee`. The language switch links to the same page in the other language. The site respects the system's reduced-motion preference, and selecting a scene keeps the tour on that scene.

## Build and run

```powershell
npm ci
npm run build
npm run test:seo
npm run preview
```

The preview serves the production build and consultation API at `http://127.0.0.1:4300`. Angular builds into `dist/martech-angular/browser`.

For live reload, run `npm run api` in one terminal and `npm start` in another. Angular CLI proxies the consultation endpoint to port 4300 during development.

## Search and deployment

`npm run build` prerenders all six pages, writes `robots.txt` and `sitemap.xml`, and prepares the static files for clean URLs on Vercel. The production origin defaults to `https://martecheg.com` for canonical URLs, language alternates, social previews, structured data, and the sitemap. If Vercel already defines `MARTECH_SITE_URL` for Production, set it to `https://martecheg.com` or remove the override to use the default. Once HTTPS is active on the primary domain, redirect the previous public host to it.

`npm run test:seo` checks the built HTML, localized links, indexing files, preview assets, and HTTP status codes. Run it with the same `MARTECH_SITE_URL` as the build. After publishing, verify the public domain in Google Search Console, submit `/sitemap.xml`, and inspect the English and Arabic home pages plus the protocol pages. Review impressions and clicks for branded and service queries over time.

The site identifies MAR.tech as the provider of smart home services in Egypt. A Google Business Profile requires the company’s confirmed public details and account access. Use the real service areas and contact information when completing or verifying that profile.

## Consultations

`POST /api/consultations` validates the form and sends it through EmailJS. The connection settings are in `server/emailjs.mjs`. Vercel serves the function from `api/consultations.js` on the same origin as the site.

Set the recipient in the EmailJS template and enable API requests for non-browser applications and private-key authorization under **Account → Security**. The template receives `name`, `phone`, `projectType`, `projectStage`, `location`, and `inquiry`.

`npm run api` and `npm run preview` use the same EmailJS sender locally.

## Artwork

The site uses optimized renders of the custom MAR.tech pavilion, including separately rendered roof, walls, and wiring layers. `tools/prepare-art.py` regenerates assets from the design folder with Python, Pillow, and NumPy.
