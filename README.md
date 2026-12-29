# Firstlane

Commuter rewards for Bengaluru. Leave before peak traffic, earn UPI cashback. Firstlane is a startup concept, and this repo is its landing page and waitlist.

Live site: https://firstlane-omega.vercel.app

## Run it locally

```
npm ci
cp .env.example .env.local
npm run dev
```

The waitlist needs `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY`. Confirmation emails are optional and need `RESEND_API_KEY` and `FIRSTLANE_FROM`.

Built with Next.js, React and Supabase. The TASA Orbiter font is used under the SIL Open Font License, included in `public/`.
