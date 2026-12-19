# Keihan Jafari · CV

A bilingual Next.js App Router site with static English and Persian pages and an independent HTML document.

## Run locally

Use Node 24 and pnpm 10.34.10. The package manager is pinned in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [English](http://localhost:3000/en) or [فارسی](http://localhost:3000/fa). The public CV works with local source files and fonts. No environment file, external data service or hosting account is needed.

For a production-like preview, run `pnpm build` and then `pnpm start --hostname 127.0.0.1`.

## Where to work

| Path                       | Responsibility                                                            |
| -------------------------- | ------------------------------------------------------------------------- |
| `app/[locale]/`            | Static localized document, metadata, section layout and responsive styles |
| `i18n/`, `messages/`       | Locale validation, routing and UI labels                                  |
| `lib/infrastructure/data/` | Original bilingual profile data and code examples                         |
| `lib/presentation/`        | CV sections, theme, interactive controls and code highlighting            |
| `tests/`                   | Content, motion, accessibility and navigation checks                      |

Read [AGENTS.md](AGENTS.md), [SDD.md](SDD.md), [PRODUCT.md](PRODUCT.md) and [DESIGN.md](DESIGN.md) before changing architecture or design.

## Verification

```sh
pnpm check
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

`pnpm check` checks formatting, ESLint, TypeScript, generated route types and unit tests. The browser suite starts and stops a production server on loopback port 3219. With Chrome installed, `PLAYWRIGHT_CHANNEL=chrome pnpm test:e2e` uses an isolated Chrome profile instead of a downloaded Chromium build.

The portrait, keyboard navigation and native project disclosures are tested in both languages. The public document makes no data requests while you read it.

## Delivery

[GitHub Actions](.github/workflows/ci.yml) runs the `CV checks` job on pull requests, pushes to `main` and manual dispatch. The existing [Vercel project](https://vercel.com/keihanafs-projects/my-cv) is linked to `keihanaf/my-cv`. Its Git integration handles previews and production on `main`. [vercel.json](vercel.json) enforces a frozen install and runs lint, unit tests and the typed Next build. No deploy token is stored in this repository.

### Before a production release

1. Obtain the owner's explicit approval to push and publish. A Git push can trigger Vercel.
2. Verify Node 24, the branch and the existing Git connection. For enforced end-to-end gating, select the GitHub job `CV checks` in branch protection or [Vercel Deployment Checks](https://vercel.com/docs/deployment-checks) where available. This setting lives outside the repository.
3. After the approved deployment, verify [English](https://my-cv-rouge.vercel.app/en), [Persian](https://my-cv-rouge.vercel.app/fa), the domain alias and the public links. Use the previous healthy deployment for an authorized rollback.

## References

[Next.js App Router](https://nextjs.org/docs/app) · [Material UI and Next.js](https://mui.com/material-ui/integrations/nextjs/) · [Motion for React](https://motion.dev/docs/react) · [Vercel Git integration](https://vercel.com/docs/git/vercel-for-github)
