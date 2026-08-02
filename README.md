# Khalili Kamal - Systems Case File Portfolio

A static-first portfolio for Muhammad Khalili Kamal, a systems-focused full-stack and cloud engineer in Cyberjaya. The site presents selected experience as operational problems, engineering decisions, system boundaries, and verified evidence.

The initial build is private and must not be published until the content and design have been approved.

## Local development

Requirements: Node.js 22.13 or newer and npm.

```bash
npm install
npm run dev
```

Open the local address printed by the development server.

## Validation

```bash
npm run lint
npm test
npm run build:pages
```

- `npm test` builds the worker-compatible version and checks critical portfolio content, links, metadata, and deployment assets.
- `npm run build:pages` creates the static GitHub Pages export in `out/`.

## Content editing

Portfolio claims and structured content live in `content/portfolio.ts`. Meaningful interface boundaries live in `components/`, and the single-page composition is in `app/page.tsx`. Global visual tokens, responsive behavior, accessibility states, and reduced-motion behavior live in `app/globals.css`.

When editing case studies:

- Keep the framing as problem -> constraints -> engineering decisions -> system produced -> outcome/evidence.
- Do not invent client names, metrics, architecture details, or personal ownership.
- Keep employer-sensitive operational details generalized.
- Only publish exact metrics that can be verified.

## GitHub Pages deployment

The workflow in `.github/workflows/pages.yml` supports both a user/organization Pages repository and project Pages hosting. It calculates the correct base path, canonical URL, and asset path during the build.

After approval:

1. Create or select the public GitHub repository.
2. In **Settings -> Pages**, choose **GitHub Actions** as the source.
3. Push the approved version to `main`, or run the workflow manually.

## Public launch checklist

- Confirm the GitHub username and repository name.
- Confirm whether a custom domain will be used.
- Confirm whether freelance availability should remain public.
- Approve which employer or project names, if any, may be shown.
- Add only verified outcome metrics.
- Confirm email and LinkedIn as the preferred calls to action.
- Review the generated social preview in `public/og.png`.

No public deployment has been performed by this repository setup.
