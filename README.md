# Piyush Yadav — Portfolio

An editorial, case-study-inspired developer portfolio built with the existing Next.js App Router, TypeScript and Tailwind CSS stack.

## Run locally

- npm ci
- npm run dev
- npm run build

All nine existing projects are defined in `lib/portfolio.ts`. Project pages use static parameters under `/projects/[slug]`. Existing project imagery and the resume remain in `public/`. The new covers are graphic project introductions, not product screenshots. Case-study text describes the product context and functionality rather than inventing measured outcomes, individual contributions or timelines.

The contact form uses the existing `/api/send-email` route; configure the existing server-only GMAIL_USER and GMAIL_PASSWORD environment variables to enable delivery. Direct email, phone and social links work independently of the form.

The previous components remain in the repository for reference. This redesign has its own branch and does not change production until merged and deployed.
