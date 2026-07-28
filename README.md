# Dipanjan Sengupta Portfolio

A polished, responsive, multi-page portfolio built with Next.js App Router, React and TypeScript.

## Pages
- Home
- About
- Experience
- Skills
- Education
- Achievements
- Contact

## Run locally
```bash
pnpm install
pnpm dev
```
Open http://localhost:3000

## Production build
```bash
pnpm build
```
The site uses `output: 'export'`, so the generated static site is placed in `out/` and can be hosted on GitHub Pages, Netlify, Cloudflare Pages or any static host.

## GitHub Pages note
For a project repository, set `basePath` and `assetPrefix` in `next.config.ts` to the repository name. For a user site such as `username.github.io`, the current config works without a base path.
