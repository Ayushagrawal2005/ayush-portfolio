# Deploy Ayush Agrawal’s portfolio on Vercel

Extract the ZIP. Open the folder where `package.json`, `vercel.json`, `build.mjs` and `assets/` are side by side. This is the project root. Choose either method below.

Before publishing, review the phone number and email in `data.mjs` and the résumé in `assets/Ayush_Agrawal_Resume.pdf`. They will be visible to visitors even if you keep your source repository private.

## Option 1 · GitHub and Vercel in your browser

1. [Create a GitHub repository](https://github.com/new) named `ayush-portfolio`. You can choose **Private**. Leave it empty so you can upload the supplied README.
2. On the new repository page, choose **uploading an existing file**. If the repository already contains files, choose **Add file → Upload files**.
3. Drag the extracted root files and the entire `assets/` folder into GitHub. Skip `dist/`, which Vercel will generate. Upload the files themselves, keeping the assets together in their folder. Click **Commit changes**.
4. Check that GitHub shows `package.json`, `vercel.json` and `assets/` at the top level. If they are inside a folder, select that folder as the Root Directory in the next step.
5. Sign in at [Vercel New Project](https://vercel.com/new) with GitHub. Grant access to the repository if prompted, then click **Import** beside it.
6. Leave the settings at their defaults unless you need to adjust the root folder. The included `vercel.json` sets the build and output directory. Click **Deploy**.
7. Open the project's **Domains** page and copy its production `.vercel.app` domain. Share this stable domain so future updates appear at the same link. Vercel redeploys commits to your production branch, usually `main`.

## Option 2 · Terminal without GitHub

Install [Node.js 24 LTS](https://nodejs.org/en/download) if needed. Open a terminal in the extracted project root and run these commands one at a time.

```sh
npm run build
npm test
npx --yes vercel@latest login
npx --yes vercel@latest --prod
```

Complete the browser login. For the first deployment, choose your account, create a new project, name it `ayush-portfolio` and accept `./` as the source directory. Keep the detected settings. For later changes, run `npx --yes vercel@latest --prod` from the same folder. Keep the local `.vercel/` folder private.

## Settings if prompted

| Setting | Value |
| --- | --- |
| Framework preset | Other |
| Root directory | `./` when the files are at the repository root |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node.js | 24.x recommended |
| Install command | Leave at default |
| Environment variables | None |

## Check the public site

- Open the production domain in a private browser window. If it asks for a login, check that you copied the production domain and review **Settings → Deployment Protection**.
- Scroll from the hero to the biography to see the portrait move. The reduced-motion setting on a visitor’s device disables the animation.
- Open `/work/` and refresh `/work/bhaavai/` directly. Check the project images, the technical notes at `/blog/` and the résumé download.
- If the build cannot find `package.json`, correct the root directory. If images are missing, check the filenames and capitalization in `assets/`. Avoid adding a catch-all rewrite since each page has its own HTML file.
- The contact form opens a draft in the visitor’s email app. The visitor must send the email. No form data is stored on Vercel.

For content or layout edits, see [README.md](README.md). Edit the source files and rebuild. Direct edits in `dist/` are overwritten on the next build.
