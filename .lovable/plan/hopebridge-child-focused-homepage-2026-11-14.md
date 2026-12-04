# HopeBridge child-focused homepage

## Scope
Implement the homepage first, using only fictional, anonymized data. Keep the existing opportunity details working. Stop after the homepage and wait for approval before building another page.

## Homepage
- Update the navigation and footer for the child-focused mission. Link only to pages that exist; do not create unfinished links to later pages.
- Use **HopeBridge** as the main heading and **Every child deserves a chance to thrive.** as the tagline.
- Replace the identifiable children’s photograph with non-identifying imagery, such as school supplies and a learning space with no people. Preserve the confirmed navy, teal, cream, gold, and white palette.
- Include clear sponsor and organization calls to action. For this frontend-only stage, they lead to relevant homepage opportunities rather than pretending registration is available.
- Show six support areas: education, healthcare, food/basic necessities, safe housing, mentorship, and development opportunities.
- Add a concise process section: an authorized representative submits a need, administrators review it, sponsors/helpers provide coordinated support, and administrators record progress.
- Show clearly labeled fictional impact statistics, with no claims of actual results.
- Feature anonymized child-support opportunities in Ethiopia and keep navigation to their existing details.
- Add safeguarding commitments: no identifying child photographs, full names, exact addresses, public medical information, child accounts, or direct sponsor-to-child communication.
- Include footer navigation and a contact area without inventing a phone number, email address, or office address.

## Reusable pieces and folder structure
Retain the current organization and add a small homepage feature:

```text
src/
  routes/
    __root.tsx                    shared navigation and footer
    index.tsx                     homepage and page metadata
    opportunities/$opportunityId.tsx  existing details
  components/
    layout/                       shared header and footer
    ui/                           existing accessible controls
  features/
    home/                         homepage, support areas, process,
                                  sample impact, safeguarding
    opportunities/                fictional data, filtering, reusable cards
  assets/                         non-identifying homepage image
  styles.css                      shared design tokens and styles
```

Reuse the existing Button, opportunity cards, icons, and design tokens. Keep fictional sample values separate from presentation.

## Dependencies and technical boundaries
- React 19, Tailwind CSS, TanStack Router/Start, Lucide icons, accessible Radix-based controls, and Vitest are already installed; no additional packages are expected.
- Preserve TanStack file routing; this environment does not run Django. No backend, database, payment processing, or real registration/login is included in this homepage milestone.
- The future Django REST Framework/PostgreSQL request remains outside this frontend implementation; a future data adapter can replace fictional fixtures without rebuilding the presentation.
- About, How It Works, dedicated Browse, Sponsor Registration, Login, and Contact pages remain subsequent milestones. Authentication choices will be resolved when that page is approved.

## Verification and handover
- Check desktop and mobile layouts, image loading, buttons, and existing opportunity-detail navigation.
- Test concrete fictional-data rules and run existing relevant tests; inspect preview errors.
- Provide a short explanation of the homepage sections and local run command (`bun install`, then `bun run dev`). The Lovable preview updates automatically.
- Stop and wait for approval before starting the next page.