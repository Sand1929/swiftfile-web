# swiftfile-web

Landing and download site for **SwiftFile** — free, local, open-source, deterministic desktop tax software.

Built with **Astro**, **TypeScript**, and **Tailwind CSS v4** (pure static output in `dist/`).

## Local Development

```bash
npm install
npm run dev
```

## Build & Type Check

```bash
npm run build
```

## Updating Download Links & Checksums

Edit `src/config/releases.ts` to update `repoUrl`, `releaseTag`, artifact filenames, and SHA-256 digests when a new desktop release is published on GitHub Releases.

## Deployment

Pushes to `main` deploy `dist/` to [swiftfiletax.org](https://swiftfiletax.org) via
`.github/workflows/deploy.yml`. In [Pages settings](https://github.com/Sand1929/swiftfile-web/settings/pages).
