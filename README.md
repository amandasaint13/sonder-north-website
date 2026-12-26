# sondernorth.com

The Sonder North Co. website. Built with Astro, hosted on Cloudflare Pages.

## Where things live
- `src/data/site.ts` — contact links, credentials strip, the three stories, FAQ, and client quotes (the quotes section stays hidden until this list has entries)
- `src/pages/` — homepage, About, story pages (`work/`), 404, and `llms.txt`
- `public/` — logos, favicons, social share image, robots.txt, redirects from old Squarespace pages (`_redirects`)

## Cloudflare Pages settings
- Framework preset: Astro
- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `NODE_VERSION` = `22`

## Run locally
```
npm install
npm run dev
```
