# radovar.com

The source of [radovar.com](https://radovar.com), the website of Radovar.

Radovar makes [Codevalanche](https://codevalanche.com), an open-source desktop app for Windows and Linux that runs Claude Code, Codex and local models in one place. Product information, downloads and the changelog live on codevalanche.com.

## Build

The site is built with Next.js and exported as static files.

```
npm ci
npm run dev        # local preview at http://localhost:3000
npm run build      # writes out/
```

`BASE_PATH` prefixes every link and asset when the site is served from a subpath. Leave it unset for the custom domain.

Every push to `main` is built and published to GitHub Pages by `.github/workflows/deploy.yml`. Changes reach `main` through reviewed pull requests.

## After a Codevalanche release

1. Write the new version and date in `app/_lib/site-metadata.ts` and `public/llms.txt`.
2. Compare the pictures in `public/media/codevalanche/` with the new release. If the app looks different, take new ones with sample data, put them in a folder named after the version and run `node scripts/build-responsive-shots.mjs`.
3. Set `checkedAgainst` in `app/_lib/site-metadata.ts`. `node --test scripts/*.test.mjs` fails until this is done.

## Structure

- `app/page.tsx` – home
- `app/{company,docs,security,privacy,terms,press,research}/` – content pages
- `app/_components/` – shared header, footer and page shell

## Contact

- Security reports: [security@radovar.com](mailto:security@radovar.com)
- Press: [press@radovar.com](mailto:press@radovar.com)
- Everything else: [info@radovar.com](mailto:info@radovar.com)
- X: [@radovarcom](https://x.com/radovarcom)
