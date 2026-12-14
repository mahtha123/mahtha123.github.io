# Mahesh Thapa Magar · Portfolio

A personal portfolio for a Java backend engineer and computer science graduate student. Built with React, TypeScript, Vite, Tailwind CSS, and Lucide React. The site runs as static files on GitHub Pages.

## Local development

Use Node.js 24 and npm. From the repository root:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Run the same lint and build checks as the deployment workflow:

```sh
npm run lint
npm test
npm run build
npm run preview
```

`npm run preview` serves the production build in `dist/` for local review.

## Update the portfolio

| To change | Edit |
| --- | --- |
| Bio, contact links, work history, education, or skills | `src/content/portfolio.ts` |
| Headline, availability, and career highlights | Update `profile` or `careerHighlights` in `src/content/portfolio.ts` |
| Featured projects | Add a shipped project to `projects` in `src/content/portfolio.ts` with a summary, stack, architecture, engineering decisions, and source URL. Add `demo` only when a public deployment is available. Use a `screenshot` preview with a reviewed WebP, alt text, and dimensions, or a `terminal` preview with a caption and example output. |
| Photos and captions | Add reviewed WebP files to `src/assets/`, then update the imports, captions, and alt text in `src/content/portfolio.ts` |
| Resume download | Replace `public/mahesh-thapa-magar-resume.pdf` with a public-safe PDF or update the filename in `src/content/portfolio.ts` |
| Page title, SEO, structured data, and link previews | Edit `index.html` and replace `public/social-preview.jpg` when needed |
| Visual styling | Edit the theme and component styles in `src/styles.css` |

In PowerShell, run `git check-ignore assets-input/resume.pdf` to verify that the source resume stays ignored, and `git diff --cached --name-only` to review files staged for your next commit. Keep originals in `assets-input/`. Export resized photos without EXIF metadata and review the public PDF for private contact data and employer details before replacing it. Keep portrait variants square and gallery exports at 660 × 550, or update the corresponding image dimensions in the section components.

Component tests live in `tests/components.test.mjs` and use Node’s built-in test runner with Vite and React’s static renderer. Pull requests run lint, tests, and a production build through `.github/workflows/validate.yml`. Pages deployment runs separately.

When updating career statistics or work history, verify the figures, official titles and dates, and employer/client relationships against the current resume.

## Deploy with GitHub Pages

1. Create a public repository named `mahtha123.github.io` under the `mahtha123` account. If it already exists, review its contents before connecting this checkout.
2. Under **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source.
3. Use `main` as the default branch. This checkout began on `master`, so rename the local branch to `main` when preparing the first push.
4. Push the reviewed source to `main`. The deployment workflow installs the locked dependencies, runs lint and build, and publishes `dist/`. You can also run **Deploy portfolio to GitHub Pages** from the Actions tab.
5. Open the URL shown by the deploy job and check the home page, resume, and images. The expected user-site URL is `https://mahtha123.github.io/`.

Vite uses `base: '/'` for a user site at the domain root. If you move to a project site, update that setting and the canonical and social URLs in `index.html`. A public GitHub Pages repository works with GitHub Free. See the [GitHub Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) and the [Vite static deployment guide](https://vite.dev/guide/static-deploy.html#github-pages).
