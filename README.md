# Shubham Sharma — Portfolio (Next.js 15 + Tailwind CSS + shadcn/ui)

Work-first personal portfolio built around the **"Every move counts"** chess concept, featuring:

- **Next.js 15 (App Router) + TypeScript + Tailwind CSS + shadcn/ui** (`Button`, `Badge`, `Card`, `Input`, `Textarea`, `Separator`, `Tabs`)
- **FY 2026–27 Defence Business Unit Work Report (Apr–Dec 2026)** in strictly public-safe terms (no client names, base names, or internal order IDs), paired with **Cumulative Career Benchmarks** via shadcn Tabs
- **Scroll-advancing career move line** (`Opening` → `Development` → `Middlegame`) with a geometric coordinate tracker
- **Visible profile photo out of the box** (`/images/profile.webp` with automatic fallback to your existing GitHub photo, then a clean `SS` monogram)
- **Working Resume PDF download** (`/assets/Shubham_Sharma_Resume.pdf`)
- **Single domain setting (`SITE_URL`)** in `src/lib/config.ts` driving canonical URL, Open Graph, Twitter cards, `sitemap.xml`, `robots.txt`, and Person JSON-LD
- **Obfuscated email & click-to-reveal phone** plus Formspree contact form with automatic `mailto:` fallback

---

## Best Free Hosting (No Netlify): Vercel Free Hobby Plan

Vercel is built by the creators of Next.js and gives you a **free `.vercel.app` domain** (for example `shubhamsharma.vercel.app`) with automatic HTTPS and zero build-plugin headaches.

### Deploy to Vercel (Step-by-Step)
1. **Extract this ZIP** on your computer.
2. **Upload the folder contents to GitHub** (create a new public repo like `shubham-portfolio-v2`, or replace the files in your existing repo — make sure `package.json`, `src/`, `content/`, and `public/` keep their folder structure and are NOT flattened into the root).
3. Go to **[vercel.com](https://vercel.com)** → click **Sign Up / Log In** → choose **Continue with GitHub**.
4. Click **Add New… → Project**, select your GitHub repository, and click **Import**.
5. Leave the Framework Preset as **Next.js** and click **Deploy**.
6. After it finishes building (~2–3 minutes), Vercel gives you a live free URL like `https://your-project-name.vercel.app`.
7. *(Recommended)* In Vercel → **Project Settings → Environment Variables**, add:
   - `SITE_URL` = your exact live Vercel URL (e.g. `https://shubhamsharma.vercel.app`)
   - *(Optional)* `NEXT_PUBLIC_FORMSPREE_ID` = your free [Formspree](https://formspree.io) form ID so contact form submissions arrive directly in your inbox (without it, the form still works via a pre-filled `mailto:` email).
   Then click **Redeploy** once so canonical & social preview tags use your exact URL.

### Other Free Non-Netlify Alternatives
- **Cloudflare Pages** (`.pages.dev`) — free unlimited bandwidth; supports Next.js via Cloudflare's Next.js adapter.
- **GitHub Pages** (`.github.io`) — free, best for static exports (`output: "export"` in `next.config.ts`).

---

## Updating Your Photo, Resume, or Content Later

- **Profile Photo:** Your photo already loads automatically from your GitHub repo fallback. To host a local copy or update your photo later, place any square/portrait image at `public/images/profile.webp`.
- **Resume PDF:** Replace `public/assets/Shubham_Sharma_Resume.pdf` with your latest PDF (keep the same filename).
- **Text, Numbers, or Skills:** Edit one file — `content/portfolio.ts`.
- **Domain Change:** Update `SITE_URL` in Vercel Environment Variables (or `FALLBACK_SITE_URL` in `src/lib/config.ts`).

---

## Local Development (Optional)

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.
