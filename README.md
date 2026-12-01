# Maxi Milina I — Developer Portfolio

A responsive personal portfolio for Maxi Milina I, an Electronics and Communication Engineering graduate and aspiring Java full-stack developer. It showcases selected projects, internship experience, and credentials, and offers a downloadable résumé and contact form.

## Run locally

With Node.js 24 and pnpm installed:

```sh
pnpm install
pnpm dev
```

Open `http://localhost:3000`. Run `pnpm test` for mocked contact form tests or `pnpm resume` to regenerate the PDF after editing the portfolio content.

## Deployment and content

The site uses React, TanStack Start, Vite, and modern CSS. Netlify runs `pnpm build`, publishes `dist/client`, and uses the TanStack Start adapter to serve rendered pages. The contact form posts to Netlify Forms using the static registration in `public/__forms.html`; submissions appear in the project's Forms dashboard. A plain local preview does not process submissions.

Edit `src/lib/site.ts` and `src/lib/portfolio.ts` to update the portfolio. Populate project source or demo links only when the destinations are confirmed.
