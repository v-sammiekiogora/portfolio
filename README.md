# Sammy Mati — Personal website

An editorial personal site for Sammy Mati, built with Next.js App Router, TypeScript, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Edit content

Current-focus content is intentionally kept separate from the page layouts:

- `src/data/now.ts` — current work, learning, exploration, and life outside work

Shared UI lives in `src/components`, and route-level composition lives in `src/app`.

## Contact form

`/contact` submits to the Formspree form `xvkrzrwa`
(`https://formspree.io/f/xvkrzrwa`) from the browser with `@formspree/react`,
so the static GitHub Pages export needs no server. The form ID is public, not a
secret, and is the default in `src/data/site.ts`; no repository setup is
required.

- Optional override: add a repository Actions variable `FORMSPREE_FORM_ID`
  (**Settings → Secrets and variables → Actions → Variables**), then re-run
  **Deploy to GitHub Pages**. Set it to `off` to show an email link instead of
  the form.
- Recommended: in Formspree, restrict submissions to `sammymati.com`.
- Spam: Formspree screens submissions automatically. Mark anything that slips
  through as spam in Formspree; add a visible CAPTCHA only if spam becomes a
  real problem.

Locally, `NEXT_PUBLIC_FORMSPREE_FORM_ID` in `.env.local` overrides the ID.
Submitting from a local build sends a real message to the Formspree inbox.

## Validate

```bash
npm run lint
npx tsc --noEmit
npm run build
```
