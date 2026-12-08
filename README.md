# Hyatt Services

Landing page for Hyatt Services — residential window cleaning in Hattiesburg, MS (window.help).

Next.js (App Router) · Tailwind CSS v4 · Motion · lucide-react · Zod · Resend

## Develop

```bash
npm install
npm run dev
```

## Where things live

- `src/lib/site.ts` — business details, service lists, FAQ copy
- `src/app/page.tsx` — page sections
- `src/components/` — header, before/after slider, contact form, video
- `src/app/actions.ts` — contact form server action
- `src/assets/` — optimized photos (originals are in the git-ignored `drive-download-*` folder)

## Contact form

Submissions are emailed through [Resend](https://resend.com). Copy `.env.example` to `.env.local`
and set `RESEND_API_KEY` (plus a `CONTACT_FROM_EMAIL` on a verified domain). Without a key, dev mode
logs submissions to the server console and production shows visitors a "please call" fallback.
