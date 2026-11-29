# jouk.ai

Frontend for jouk.ai, built with Next.js (App Router), React and TypeScript.

## Run

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build      # static site in out/
npm run typecheck
```

## Deploy

`.github/workflows/deploy.yml` type-checks and builds every pull request to
`main`. Pushes to `main` are also published to GitHub Pages at
https://jouk.ai.

One-time setup:

1. In the repository's Pages settings, set the source to "GitHub Actions" and
   the custom domain to `jouk.ai`. (A private repository needs a paid GitHub
   plan for Pages.)
2. At the domain registrar, replace the parking records with:

   | Type  | Host  | Value                 |
   | ----- | ----- | --------------------- |
   | A     | `@`   | `185.199.108.153`     |
   | A     | `@`   | `185.199.109.153`     |
   | A     | `@`   | `185.199.110.153`     |
   | A     | `@`   | `185.199.111.153`     |
   | AAAA  | `@`   | `2606:50c0:8000::153` |
   | AAAA  | `@`   | `2606:50c0:8001::153` |
   | AAAA  | `@`   | `2606:50c0:8002::153` |
   | AAAA  | `@`   | `2606:50c0:8003::153` |
   | CNAME | `www` | `dbiton.github.io`    |

3. Once GitHub has issued the certificate, turn on "Enforce HTTPS".

## Logo

The logo is drawn in LaTeX (TikZ) in `logo/mark.tex`. The other `.tex` files in
`logo/` are earlier design rounds. To rebuild on macOS (needs
`brew install tectonic` and `npm install`):

```bash
./logo/build.sh
```

This writes PDF and PNG previews to `logo/`, and exports `public/logo.svg` (used
in the header) and `app/icon.svg` (browser-tab icon).

## Edit

| What                    | Where             |
| ----------------------- | ----------------- |
| Text                    | `content.ts`      |
| Page layout             | `app/page.tsx`    |
| Colors and styling      | `app/globals.css` |
| Page title and metadata | `app/layout.tsx`  |
| Logo and favicon        | `logo/mark.tex`   |
