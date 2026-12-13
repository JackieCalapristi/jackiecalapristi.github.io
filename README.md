# jackiecalapristi.github.io

My personal site: about, work, side quests, and blog. Built with [Astro](https://astro.build).

## Run it locally

Requires Node 20.3+ (`nvm use` picks it up from `.nvmrc`).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static build into dist/
npm run check    # type-check (needs Node 20.19+ or 22)
npm run preview  # serve the built site
```

## Where things live

| What | Where |
| --- | --- |
| Pages | `src/pages/` |
| Blog posts (Markdown) | `src/content/blog/` |
| Side quests list | `src/data/sideQuests.ts` |
| Work history | `src/data/work.ts` |
| Name, links, nav | `src/data/site.ts` |
| Colors, fonts, shared styles | `src/styles/global.css` |

To add a blog post, drop a `.md` file in `src/content/blog/` with `title`, `description`, and `pubDate` frontmatter. Set `draft: true` to hide it.

## Deploying

Pushing to `master` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.
One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
