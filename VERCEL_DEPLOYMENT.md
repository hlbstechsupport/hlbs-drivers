# 🚀 Deploying HLBS Website on Vercel

## Prerequisites

- A [Vercel account](https://vercel.com/signup) (free tier works)
- The code pushed to GitHub at: `https://github.com/hlbstechsupport/hlbs-drivers`

---

## Step 1 — Import the Repository

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **"Import Git Repository"**
3. Connect your GitHub account if not already connected
4. Search for and select the repository: **`hlbstechsupport/hlbs-drivers`**
5. Click **Import**

---

## Step 2 — Configure Project Settings

On the configuration screen, set the following:

| Setting | Value |
|---------|-------|
| **Framework Preset** | Next.js |
| **Root Directory** | `hlbs-website` |
| **Build Command** | `npx next build` (auto-detected) |
| **Output Directory** | `.next` (auto-detected) |
| **Install Command** | `npm install` (auto-detected) |
| **Node.js Version** | 18.x or 20.x |

> [!IMPORTANT]
> The **Root Directory** must be set to `hlbs-website` since the Next.js project lives inside that subfolder, not at the repository root.

### How to set Root Directory:
1. Click **"Edit"** next to Root Directory
2. Type `hlbs-website`
3. Click **Continue**

---

## Step 3 — Environment Variables (Optional)

No environment variables are required for the basic deployment. The site uses static data from `src/lib/data.ts` and public assets.

If you add environment variables later (e.g., for API keys), add them in:
**Settings → Environment Variables**

---

## Step 4 — Deploy

1. Click **"Deploy"**
2. Wait for the build to complete (usually 1–3 minutes)
3. Once done, Vercel will give you a deployment URL like: `https://hlbs-drivers-xxxx.vercel.app`

---

## Step 5 — Custom Domain (Optional)

To connect your custom domain (e.g., `hlbstech.com`):

1. Go to **Project Settings → Domains**
2. Add your domain: `hlbstech.com`
3. Vercel will show DNS configuration instructions:
   - **Option A (Recommended):** Add a CNAME record pointing to `cname.vercel-dns.com`
   - **Option B:** Use Vercel nameservers for full DNS management
4. Wait for DNS propagation (usually 5–30 minutes)

---

## Step 6 — Verify Deployment

After deployment, verify:

- [ ] Homepage loads with hero carousel and correct images
- [ ] Products page shows all 98 configurations
- [ ] Product detail pages load with spec download buttons
- [ ] PDF spec downloads work (from GitHub Releases)
- [ ] About page shows Board of Directors (no Key Contacts)
- [ ] Certifications page loads with download buttons
- [ ] Contact page with Google Forms integration works
- [ ] Support pages load correctly
- [ ] Driver download page connects to GitHub Releases API
- [ ] All images load properly
- [ ] Mobile responsive layout works

---

## Automatic Deployments

Once connected, Vercel automatically deploys:
- **Production** deployment on every push to `main` branch
- **Preview** deployment on every pull request

---

## Troubleshooting

### Build fails with "missing module" error
- Make sure the **Root Directory** is set to `hlbs-website`
- Verify `package.json` exists in the `hlbs-website` folder

### Images not loading
- Ensure images are in `hlbs-website/public/images/`
- Check that image paths in code start with `/images/`

### PDF downloads not working
- PDF spec downloads link to GitHub Releases — ensure the release at `v1.0.0` exists
- Certification PDFs are in `hlbs-website/public/pdfs/certifications/`

### ESLint errors blocking build
If ESLint errors block the build, add this to `hlbs-website/next.config.mjs`:
```js
const nextConfig = {
    eslint: {
        ignoreDuringBuilds: true,
    },
};
```

---

## Project Structure

```
hlbs-drivers/                  ← GitHub repository root
├── .gitignore
├── VERCEL_DEPLOYMENT.md       ← This file
├── HLBSTech_Website_Redesign_Assets/
│   └── prompt.txt             ← Website documentation
└── hlbs-website/              ← Root Directory for Vercel
    ├── package.json
    ├── next.config.mjs
    ├── tailwind.config.ts
    ├── tsconfig.json
    ├── public/
    │   ├── images/            ← All website images
    │   ├── pdfs/              ← Certification PDFs
    │   └── specs/             ← Spec sheet PDFs
    └── src/
        ├── app/               ← Next.js App Router pages
        ├── components/        ← Reusable UI components
        └── lib/               ← Data and utilities
```
