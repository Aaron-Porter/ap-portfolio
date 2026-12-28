# Aaron Porter — Portfolio

The source for [aaronporter.io](https://aaronporter.io), built with Next.js, StyleX, and Motion and deployed on Vercel.

## Development

Use Node.js 24 to match the Vercel build.

```bash
npm install
npm run dev
```

Run `npm run typecheck` and `npm run build` before publishing changes.
The 2016 archive remains available locally at `/archive/2016`. Its routes and
files are excluded from Vercel uploads through `.vercelignore`.

## Analytics

The public portfolio uses the original Framer site's GA4 stream, `G-ELSCWK4ZGJ`.
The Google tag loads only on `https://aaronporter.io` for pages in the sitemap.
Development, localhost and Vercel previews stay out of those reports.
Keep history-based page views enabled in GA4 Enhanced Measurement so
client-side navigation counts once. The app does not send manual page views.
