# Arhum Jain

## Developer portfolio

A static portfolio for my full-stack and generative AI projects, internships, research, and education.

## Live website

[arhumjain2004.github.io](https://arhumjain2004.github.io/)

## Features

- Responsive navigation with keyboard controls and section links
- Light and dark themes with a saved preference
- Expandable technical details for DocMind AI, BeatFlow, and BERT research
- Direct contact and profile links, with optional resume support
- Social metadata, Person structured data, and a sitemap

## Technology stack

React, TypeScript, Motion, Vite, Tailwind CSS, Lucide React, and locally served Plus Jakarta Sans. ESLint checks source files. GitHub Actions builds the static GitHub Pages site.

## Project structure

```text
.github/workflows/deploy.yml   Production build and deployment
public/                        Favicon and crawler files
src/
  App.tsx                      Portfolio sections and reusable UI
  Effects.tsx                  Motion effects and statistics
  Skills.tsx                   Technology cards
  logos.ts                     Local technology icons
  Header.tsx                   Navigation and theme controls
  StackArt.tsx                 Decorative SVG illustration
  data.ts                      Portfolio content
  index.css                    Layout, themes and breakpoints
  main.tsx                     React entry point
index.html                     Metadata and page shell
vite.config.js                 Build and resume detection
eslint.config.js               Lint rules
```

## Prerequisites

Use Node.js 24 and npm. No environment variables or backend services are required.

## Local installation

```sh
git clone https://github.com/arhumjain2004/arhumjain2004.github.io.git
cd arhumjain2004.github.io
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Testing, linting, and production build

```sh
npm run lint
npm run typecheck
npm run build
npm run preview
```

Preview serves the latest build from `dist/`. Check the mobile menu, keyboard focus, external links, theme persistence, and project disclosures before release. Rebuild after edits.

## Updating content

Edit `src/data.ts` to change personal information, education, projects, skills, achievements, or experience. Keep the title, description, canonical URL, and Person data in `index.html` consistent with profile changes. If the domain changes, also update the crawler files in `public/`.

### Resume

Create `public/resume/` and add the approved PDF as `Arhum_Jain_Resume.pdf`. Restart Vite or rebuild. The header and hero will link to the file, and Contact will offer a download. Removing the file and rebuilding hides all resume links. Review the PDF for private details before publishing it.

### Project screenshots

The DocMind dashboard (image1.png) and BeatFlow login (image2.png) are in `public/images/projects/`. When replacing an image, update its public URL, native width and height, and descriptive alt text in `src/data.ts`. Omit the image field for a text-only project.

## GitHub Pages deployment

This user site uses the root path `/`. In the repository, open Settings → Pages → Build and deployment and select GitHub Actions as the source before releasing the migration. Ensure the github-pages environment allows deployment from main.

Only pushes to `main` trigger the workflow. It installs dependencies from the lockfile, lints, type-checks, builds, and uploads `dist/` as the Pages artifact. Review the Actions run and check the live URL after deployment. Keep generated files out of Git.

## Author

[Arhum Jain](https://github.com/arhumjain2004) · [LinkedIn](https://www.linkedin.com/in/arhum-jain-5192a32a0/) · [Email](mailto:arhumj614@gmail.com)
