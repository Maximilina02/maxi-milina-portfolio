# Maxi Milina I portfolio

- `src/routes/index.tsx` composes the single-page React portfolio. TanStack Start renders the document, and in-page anchors handle navigation.
- `src/lib/portfolio.ts` contains skills, projects, employment, education, and credentials; `src/lib/site.ts` holds identity and contact information. Use only provided profile, repository, and demo URLs. Keep the illustrated placeholder until a real profile image is supplied.
- `src/styles.css` contains the design tokens, responsive breakpoints, and reduced-motion treatments. Use semantic HTML, named controls, accessible focus states, and CSS rather than new UI dependencies.
- `src/components/ContactForm.tsx` POSTs to Netlify Forms. Keep submitted field names synchronized with `public/__forms.html` and update the adjacent mock tests when changing the payload. Local Vite previews do not deliver Netlify Forms messages; never send live submissions as tests without permission.
- `public/maxi-milina-resume.pdf` is generated from the site data with `pnpm resume`. Regenerate it after changes to résumé content, and keep the PDF in source control so it is served without generation at deploy time.
- The Netlify adapter handles SSR and publishes static files from `dist/client`. Do not hand-edit the generated route tree.
