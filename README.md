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

Pushes to `main` deploy `dist/` to [swiftfiletax.com](https://swiftfiletax.com) via
`.github/workflows/deploy.yml`. In [Pages settings](https://github.com/Sand1929/swiftfile-web/settings/pages),
use **GitHub Actions** as the source and `swiftfiletax.com` as the custom domain.
GitHub Actions deployments use the domain in Pages settings and ignore `CNAME` files.

| DNS name | Type | Value |
| --- | --- | --- |
| `@` | A | `185.199.108.153` |
| `@` | A | `185.199.109.153` |
| `@` | A | `185.199.110.153` |
| `@` | A | `185.199.111.153` |
| `www` | CNAME | `sand1929.github.io.` |

Enable **Enforce HTTPS** in Pages settings once GitHub issues the certificate.
