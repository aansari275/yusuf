This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

## Monkey Camp Caper (synced from Noor's site)

The 3D game **Monkey Camp Caper** (`app/components/games/MonkeyCamp3D.tsx` and
`app/components/games/monkeyCamp/**`) is written and polished in the
`noor-fatima-website` repo and copied here by a script. **Do not edit those files here**:
change the game in the other repo, then re-run the sync from this repo's root:

```bash
npm ci                                   # once: the sync uses this repo's tailwindcss to check classes
node scripts/sync-monkey-camp.mjs        # source defaults to ../noor-fatima-website
node scripts/sync-monkey-camp.mjs --source /path/to/noor-fatima-website
node scripts/sync-monkey-camp.mjs --check   # writes nothing, exits 1 if the copy is out of date
```

The script copies the engine files byte-for-byte except for documented mechanical
transforms (localStorage prefix `yusuf:monkey-camp`, a local stand-in for Noor's online
leaderboard hook, and Tailwind classes mapped to this site's fonts and colours; add `--table`
to print the class map). It fails loudly, naming the problem, if the source changed in a way
it does not understand. Then run `npx tsc --noEmit && npm run build` and commit.
