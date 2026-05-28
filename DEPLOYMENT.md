# 🚀 Deployment Guide — THEOREMX 2026

This guide covers pushing your repo to GitHub and deploying to Vercel.

---

## 1️⃣ Initialize Git & Push to GitHub

### Create a new GitHub repository

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `theoremx-2026` (or your choice)
3. Description: `THEOREMX 2026 — Flagship AI & Data Science Project Expo website`
4. **Public** (recommended for GitHub Pages) or Private
5. **Do NOT** initialize with README (we already have one)
6. Click **Create repository**

### Push your local code

```bash
# Initialize git (if not already)
git init

# Add all files
git add .

# Commit
git commit -m "feat: THEOREMX 2026 — launch cinematic event website"

# Rename default branch to main
git branch -M main

# Add your GitHub remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/theoremx-2026.git

# Push
git push -u origin main
```

---

## 2️⃣ Deploy to Vercel (Recommended)

### Option A: Vercel Dashboard (Easiest)

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **Continue with GitHub** and authorize Vercel
3. Select your `theoremx-2026` repository
4. Vercel auto-detects:
   - **Framework**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy**
6. Wait ~40 seconds — your site will be live at `https://theoremx-2026.vercel.app`

### Option B: Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login
vercel login

# Deploy from your project folder
vercel

# Follow prompts:
# - Set up and deploy? Y
# - Which scope? (your account)
# - Link to existing project? N
# - Project name: theoremx-2026
# - Directory: ./
# - Build settings: (defaults are fine)

# Production deployment
vercel --prod
```

### Custom Domain (Optional)

1. In Vercel dashboard, go to your project → **Settings** → **Domains**
2. Add your domain (e.g., `theoremx.drmgrdu.ac.in` or `theoremx2026.com`)
3. Follow DNS instructions
4. Vercel provisions SSL automatically

---

## 3️⃣ Alternative: GitHub Pages Deployment

If you prefer GitHub Pages over Vercel:

```bash
# Build the project
npm run build

# The dist/index.html is a single self-contained file
# Create a gh-pages branch
git checkout -b gh-pages

# Move dist files to root
mv dist/* ./
rmdir dist

# Commit & push
git add .
git commit -m "deploy: GitHub Pages single-file build"
git push -u origin gh-pages
```

Then enable GitHub Pages:
1. Repo → Settings → Pages
2. Source: Deploy from a branch
3. Branch: `gh-pages` / root
4. Save

Your site will be live at `https://YOUR_USERNAME.github.io/theoremx-2026/`

---

## 4️⃣ Environment Setup (Optional)

If you want to use environment variables:

Create `.env.local`:

```bash
VITE_GOOGLE_FORM_LINK="https://docs.google.com/forms/d/e/.../viewform"
VITE_EVENT_DATE="2026-03-14"
```

Update `src/lib/data.ts` to use:

```ts
export const GOOGLE_FORM_LINK =
  import.meta.env.VITE_GOOGLE_FORM_LINK || "https://...";
```

On Vercel:
- Project → Settings → Environment Variables
- Add each variable
- Redeploy

---

## 5️⃣ Post-Deployment Checklist

- [ ] Visit the deployed URL, test navigation
- [ ] Click "Register Free" → modal opens Google Form correctly
- [ ] Test on mobile (Chrome DevTools)
- [ ] Run Lighthouse audit (should score >95)
- [ ] Verify OpenGraph tags with [og.dev](https://og.dev)
- [ ] Submit sitemap to Google Search Console
- [ ] Set up Vercel Analytics (Project → Analytics → Enable)

---

## 📞 Support

- **Vercel docs**: https://vercel.com/docs
- **Vite deployment**: https://vitejs.dev/guide/static-deploy.html
- **GitHub Pages**: https://docs.github.com/pages

---

**Deployment is complete. Share the link. Disrupt fearlessly.**
