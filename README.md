# Gem State Offroad

The blog at [gemstateoffroad.com](https://gemstateoffroad.com), built with [Astro](https://astro.build) and hosted on GitHub Pages.

## Writing a post

Add a Markdown file to `src/content/posts/`. The file name becomes the URL (`my-trip.md` → `/posts/my-trip/`).

```markdown
---
title: Owyhee Backcountry Byway
date: 2026-12-10
description: One-line summary shown on the home page.
location: Owyhee County       # optional
tags: [trail report, owyhees] # optional
draft: false                  # set true to hide it
---

Your post goes here.
```

Commit and push to `main` (or use **Add file → Create new file** right on GitHub). The site rebuilds and deploys in about a minute.

Images: drop them in `public/images/` and reference them as `![Alt text](/images/photo.jpg)`.

## Running it locally (optional)

```bash
npm install
npm run dev   # http://localhost:4321
```

## One-time setup

1. **Settings → Pages → Build and deployment → Source:** choose **GitHub Actions**.
2. **Settings → Pages → Custom domain:** enter `gemstateoffroad.com`, then tick **Enforce HTTPS** once the certificate is issued.
3. **Cloudflare DNS** for `gemstateoffroad.com`:
   - Four `A` records on `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record `www` → `<your-github-username>.github.io`
   - Set these to **DNS only** (grey cloud) until GitHub issues the HTTPS certificate. You can switch to proxied afterwards with SSL/TLS mode set to **Full**.
