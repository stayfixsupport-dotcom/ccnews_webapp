# Website Deployment & Google Play Checklist — C.C.NEWS

The static website lives at `public/website/index.html` and is bundled into `dist/website/index.html`, so once deployed on Netlify it is live at:

- **Website URL:** `https://ccnews-webapp.netlify.app/website/`
- **App URL:** `https://ccnews-webapp.netlify.app/`
- **In-app Contact page:** `https://ccnews-webapp.netlify.app/contact`
- **In-app About page:** `https://ccnews-webapp.netlify.app/about`
- **In-app Authors & Publishers page:** `https://ccnews-webapp.netlify.app/authors`
- **In-app Privacy Policy:** `https://ccnews-webapp.netlify.app/privacy`
- **In-app Terms of Use:** `https://ccnews-webapp.netlify.app/terms`

Configured publisher & developer details (`src/lib/app-config.ts`):

- **Owner & Publisher:** Rezzak Guerchouh
- **Email:** `guerchouhr@gmail.com`
- **Phone:** `+2135 578322`
- **Package ID:** `app.ccnews.ccnews_app`

---

## Google Play submission checklist

Before resubmitting in Google Play Console:

- [ ] Confirm `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` are configured on Netlify so posts (< 3 months old) load cleanly on `https://ccnews-webapp.netlify.app/`
- [ ] Run `supabase/migrations/20261115000000_news_compliance.sql` in the Supabase SQL Editor
- [ ] Verify `https://ccnews-webapp.netlify.app/website/` and `/contact` load directly without signing in
- [ ] Set **Website** to `https://ccnews-webapp.netlify.app/website/` and **Email** (`guerchouhr@gmail.com`) / **Phone** (`+2135 578322`) under **Store listing contact details**
- [ ] Update the contact URL in **App content → News and magazines declaration** to `https://ccnews-webapp.netlify.app/contact` (or `https://ccnews-webapp.netlify.app/website/#contact`) and confirm the app category is **News & Magazines**
- [ ] Rebuild and upload a new Android release (AAB) if your Android package points to bundled assets instead of the remote URL
