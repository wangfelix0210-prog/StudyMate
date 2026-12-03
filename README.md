# StudyMate

StudyMate is a portfolio prototype for helping UNSW students find a study partner. This repository includes the landing page, product case study, interactive matching demo, business rules, analytics demo, product documentation, and an owner-only request dashboard.

**Live project:** https://studymate-campus-connect.wangfelix0210.chatgpt.site/

## Edit it

You may fork this repository, change the UI or demo records, and submit a pull request. The MIT license covers the authored source; third-party dependencies and their included notices retain their respective licenses. Contributions should keep the fictional analytics clearly labelled and should never include actual student contact details.

The **200 fictional requests** are plain JSON in [`demo-data/requests.json`](demo-data/requests.json). Change a course, time, status, or other value there to update both `/analytics/records` and the owner's demo view. Alternatively, run `node scripts/generate-demo-data.mjs` to regenerate all 200 records with the fixed seed. The emails end in `example.invalid`; they are not real people. Week dashboard figures for visits and conversion are illustrative values in `app/analytics/page.tsx`. The actual request database is separate and is not included here.

## Run locally

Requirements: Node.js 22.13 or newer and npm.

```bash
npm ci
npm run dev
```

The local site uses the Cloudflare/Vinext development setup. Apply the migration in `drizzle/0000_melodic_albert_cleary.sql` to the local `DB` D1 binding before submitting the form or opening the real-data admin view. The Sites starter's `scripts/sites-env.mjs` and `vite.config.ts` provide the local binding setup.

## Deploy your own copy

1. Create your own ChatGPT Site and replace `REPLACE_WITH_YOUR_OWN_SITE_ID` in `.openai/hosting.json` with **your** project ID. Never reuse another person's deployment ID.
2. Bind a separate Cloudflare D1 database as `DB` and apply the tracked migration. This repository has no production records or database snapshot.
3. Set the production runtime variable `STUDYMATE_ADMIN_EMAIL` to your own ChatGPT account email. Without it, `/admin` denies access. For local preview, use a local `.dev.vars` file; it is ignored by Git.
4. Build and publish through your own Sites account. Hosting, database, and identity settings belong to the fork's owner.

The site defaults to English. The fixed `中文` button changes the visible page to Chinese and `English` switches it back; saved form values remain unchanged. The public `/analytics` and `/analytics/records` pages are demonstration data; `/admin` reads actual saved requests only for the configured owner. Sharing source does **not** give contributors access to the live site's administration or real user records.

## Project structure

| Path | Purpose |
| --- | --- |
| `app/page.tsx` | Student landing and matching request form |
| `app/demo/page.tsx` | Interactive product walkthrough |
| `app/logic/page.tsx` | Matching and exception rules |
| `app/analytics/` | Fictional dashboard and records |
| `app/docs/page.tsx` | Product documentation |
| `app/admin/page.tsx` | Owner-only real request view and demo toggle |
| `app/api/requests/route.ts`, `db/`, `drizzle/` | Form validation, persistence, and schema |
| `demo-data/requests.json` | Editable fictional sample records |

## License

MIT, see [LICENSE](LICENSE). Copyright © 2026 Jiazheng Wang.
