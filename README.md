# MAR.tech Angular

The project was generated with Angular CLI. The mobile-first site opens in English by default and remembers the visitor’s English or Arabic selection in their browser. It respects the system's reduced-motion preference, and selecting a scene keeps the tour on that scene.

## Build and run

```powershell
npm ci
npm run build
npm run preview
```

The preview serves the production build and consultation API at `http://127.0.0.1:4300`. Angular builds into `dist/martech-angular/browser`.

For live reload, run `npm run api` in one terminal and `npm start` in another. Angular CLI proxies the consultation endpoint to port 4300 during development.

## Consultations

`POST /api/consultations` validates the form and appends each successful request to `data/consultations.jsonl`. The Node server needs persistent writable storage in production. Set `MARTECH_REQUEST_FILE` to an absolute path when that storage lives outside the project. The API must be served at the same origin as the Angular frontend.

The form confirms successful storage. Email notifications require a separate integration.

## Artwork

The site uses optimized renders of the custom MAR.tech pavilion, including separately rendered roof, walls, and wiring layers. `tools/prepare-art.py` regenerates assets from the design folder with Python, Pillow, and NumPy.
