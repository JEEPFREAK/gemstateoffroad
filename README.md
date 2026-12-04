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

### Posts with photos

Make the post a folder and put the photos next to it:

```
src/content/posts/owyhee-loop/
  index.md
  cover.jpg
  creek-crossing.jpg
```

In `index.md`, add a cover photo to the front matter and drop photos anywhere in the text:

```markdown
---
title: Owyhee Loop
date: 2026-12-10
description: Two days of slickrock and sagebrush.
cover: ./cover.jpg
coverAlt: Jeep parked above the canyon at sunset
---

![Rig crossing the creek](./creek-crossing.jpg)
*An italic line right under a photo becomes its caption.*
```

Upload straight from your phone/camera, no resizing needed. The build makes compressed, phone-sized versions automatically.

## Running it locally (optional)

```bash
npm install
npm run dev   # http://localhost:4321
```

## Hosting

Deployed by Cloudflare Workers Builds, connected to this repo. `wrangler.jsonc` serves the built `dist/` folder as static assets.
The custom domain is attached under **Workers & Pages → gemstateoffroad → Settings → Domains & Routes**.
