# Piyush Yadav — Portfolio

An editorial, case-study-inspired developer portfolio built with the existing Next.js App Router, TypeScript and Tailwind CSS stack.

## Run locally

- npm ci
- npm run dev
- npm run build

All nine existing projects are defined in `lib/portfolio.ts`. Project pages use static parameters under `/projects/[slug]`. Existing project imagery and the resume remain in `public/`. The new covers are graphic project introductions, not product screenshots. Case-study text describes the product context and functionality rather than inventing measured outcomes, individual contributions or timelines.

The contact form uses the existing `/api/send-email` route; configure the existing server-only GMAIL_USER and GMAIL_PASSWORD environment variables to enable delivery. Direct email, phone and social links work independently of the form.

The previous components remain in the repository for reference. The redesign is intended for the main branch. Deployment depends on the connected hosting configuration.

## Reference styling

The black background, white headings and dark controls are adapted from the supplied screenshot of dharmeshnayak.com. The original CSS and font family could not be inspected. OpenPixel Serif (SIL OFL 1.1) is a locally hosted substitute, not an identification of the original font. Source: https://github.com/sophne/openpixel/tree/9de284c226f5c1634d8435857aeef4450d8b57c5/web/public/fonts . Existing project logos are used as covers; these are not actual app screenshots. The project pages use a centered case-study title and dedicated circular back control.
