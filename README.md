# Gem State Offroad

The blog at [gemstateoffroad.com](https://gemstateoffroad.com), built with [Astro](https://astro.build) and hosted on Cloudflare Workers (static assets).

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

Commit and push to `main` (or use **Add file → Create new file** right on GitHub). Cloudflare's Git integration rebuilds (`npm run build`) and deploys (`npx wrangler deploy`) in about a minute.

Images: drop them in `public/images/` and reference them as `![Alt text](/images/photo.jpg)`.

## Running it locally (optional)

```bash
npm install
npm run dev   # http://localhost:4321
```

## Hosting

Deployed by Cloudflare Workers Builds, connected to this repo. `wrangler.jsonc` serves the built `dist/` folder as static assets.
The custom domain is attached under **Workers & Pages → gemstateoffroad → Settings → Domains & Routes**.
