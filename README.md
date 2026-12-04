# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## HopeBridge homepage

Run locally with `bun install` and `bun run dev`. Run the relevant checks with `bun run test`. The Lovable preview updates automatically.

- The root layout shares navigation and a footer across the homepage and existing opportunity details.
- The home feature assembles the mission, support-area cards, four-step process, fictional impact statistics, searchable child-support opportunities, and safeguarding commitments.
- Home data maps six support areas onto the existing fictional cases and excludes adult cases from the homepage. Existing detail URLs remain unchanged.
- Opportunity cards reuse the existing details navigation. Sponsor and organization buttons select homepage opportunities; they do not register accounts or collect money.
- All statistics and cases are fictional. Contact details, accounts, payments, a Django service, and subsequent content pages are not implemented in this milestone.
