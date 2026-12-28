# Ayush Agrawal’s portfolio

This is a static site built from HTML templates, CSS and browser JavaScript. It has no runtime dependencies on an API, database, content platform or font CDN.

**[Deploy to Vercel](DEPLOY.md)** with GitHub or the Vercel CLI. Use the folder containing `vercel.json` and `package.json` as the project root. The ZIP also contains a prebuilt copy of the site in `dist/`.

## Run locally

Use Node.js 22.2 or later. The build and tests use the Node standard library. No dependency installation is required.

```sh
npm run build
npm test
npm start
```

The local server serves only `dist/` at `http://localhost:3000/`. Set `PORT` to use another port. After editing the source, run `npm run build` and reload. The server reads the files from disk on each request. The `npm run dev` command combines the initial build and start.

## Pages

| Page | Route |
| --- | --- |
| Home, biography, skills, projects, background, notes and contact | `/` |
| All projects | `/work/` |
| SwasthyaConnect | `/work/swasthya-connect/` |
| ScamIntelli | `/work/scamintelli/` |
| BhaavAI | `/work/bhaavai/` |
| CERTIFY | `/work/certify/` |
| CodePilot AI | `/work/codepilot-ai/` |
| All technical notes | `/blog/` |
| Triage in rural care | `/blog/rural-telemedicine/` |
| Starting a model service | `/blog/model-startup/` |
| Reading a confusion matrix | `/blog/expression-errors/` |
| What OCR can verify | `/blog/certificate-ocr/` |
| Editor context for a coding assistant | `/blog/editor-context/` |

## Editing guide

- Edit profile links, skills, background, case studies and notes in `data.mjs`. The four featured items are ordered in the home template. All projects appear on the work index.
- Page layouts, contact controls and cover typography live in `components.mjs`. The shared artwork and icon paths are in `art.mjs`.
- `assets/style.css` holds the layout, responsive rules, colors and motion preferences. `assets/site.js` handles the menu, portrait, entry effects, text reveal and email draft.
- Replace the résumé or portraits in `assets/` under the same filenames, or update the filenames in the source. SwasthyaConnect uses a capture of the live prototype, while CERTIFY and CodePilot AI use screenshots from Ayush’s GitHub portfolio. The BhaavAI panel is rendered from the supplied example, without a webcam image. ScamIntelli retains an editorial cover. The technical notes were drafted for this site from the project descriptions.
- The local Archivo font is distributed under the SIL Open Font License. The license is included in `assets/Archivo-OFL.txt`.
- `build.mjs` generates the HTML files, SVG artwork and a small paper texture. Rebuilding overwrites generated files. If you remove a project, remove its obsolete folders from the published output too.

## Contact and publication

The contact form checks the fields and opens a prefilled draft with the visitor’s email application. Visitors send the draft themselves. The form shows an email fallback and keeps the typed message available. This site stores no submissions. A mail app or a registered webmail handler is needed for the email links.

Vercel builds the site from the source files. Only the contents of `dist/` are served. On a different static host, serve the contents of `dist/` with directory index support. All pages have relative paths and work under a subdirectory. No rewrite rule is required. The website includes the résumé, phone number and email address, which will become public if you publish it.

See [the design study](DESIGN.md) for template measurements and design decisions. [The verification report](QA.md) records checks and limitations.
