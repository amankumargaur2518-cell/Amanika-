# #Amanika — Wedding Invitation

Mobile-first wedding invitation for Dr. Aman Gaur & Dr. Malvika Kishore, built with React, TypeScript and Vite.

## Deploy to Vercel

1. Extract this ZIP and upload the `amanika-wedding-app` folder to a new GitHub repository.
2. Sign in at https://vercel.com and choose **Add New → Project**.
3. Import that GitHub repository.
4. Vercel should detect Vite. The included `vercel.json` configures:
   - Install command: `npm install`
   - Build command: `npm run build`
   - Output directory: `dist`
5. Select **Deploy**. Vercel will provide a public `*.vercel.app` URL.

The `vercel.json` rewrite supports client-side routes and query-string invitation links. Query strings such as `?guest=...` and `?admin=true` are preserved by the browser.

## Run locally

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Guest links

- Public invitation: `https://YOUR-DOMAIN/`
- Personalized invitation: `https://YOUR-DOMAIN/?guest=Dr.+Rajesh+Sharma+%26+Family`
- Host link generator: `https://YOUR-DOMAIN/?admin=true`

The host generator creates personalized URLs and WhatsApp share links.

## Required pre-launch review

1. Verify all names, dates, event timings, venue details and travel estimates in `src/config/weddingConfig.ts`.
2. Confirm the Gaur family WhatsApp number in `concierge.gaurFamilyWhatsApp`. RSVP opens a pre-filled WhatsApp message to this number; the guest must press **Send**.
3. Add the six optional story photos as `public/assets/story-1.jpg` through `story-6.jpg`. Missing story photos are automatically hidden.
4. Add `public/assets/venue.jpg` if you want a venue photograph.
5. Test the complete invitation on a phone and desktop after deployment, including RSVP, guest-specific links, WhatsApp sharing and the host studio.

## RSVP and wishes storage — important

The current default data mode is `localStorage`: RSVP and wishes saved through the site are stored only in the visitor's browser. RSVP is also prepared for delivery to the configured family WhatsApp number, but the guest must press **Send** in WhatsApp. Wishes are not shared between devices.

For a centralized guest list and shared wishes wall, create a Supabase project, run `supabase/schema.sql` in its SQL Editor, then configure the project URL and anon key in `src/config/weddingConfig.ts` and set `backend.mode` to `supabase`. The included policies allow public RSVP/wish submission and public wishes reading, but do not expose RSVP rows to visitors. Never put a Supabase service-role key in a browser app.

## Included assets

All eight mood-board images and the miniature intro video are included in `public/assets/`.
