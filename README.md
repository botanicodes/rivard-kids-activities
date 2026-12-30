# What Should I Do? 🎉

A fun web app that helps kids pick something to do around the house (no screens!).
Tap the big button, watch the activities spin like a prize wheel, and land on something fun, complete with confetti and sound effects.

Built with React 19, TypeScript, Vite, Tailwind CSS, Motion (animations) and TanStack Query, organized following [Bulletproof React](https://github.com/alan2207/bulletproof-react).

## Adding or removing activities

All activities live in **[`public/data/activities.json`](public/data/activities.json)**. To change the list:

1. Open the file on GitHub and click the pencil icon (or edit locally).
2. Add, change or delete an entry:

   ```json
   { "id": "blanket-fort", "title": "Build an epic blanket fort", "emoji": "🏰", "location": "inside", "category": "building" }
   ```

   | Field      | Rules                                                     |
   | ---------- | --------------------------------------------------------- |
   | `id`       | Unique, lowercase, dashes between words                   |
   | `title`    | What the kids see                                         |
   | `emoji`    | One emoji shown big on the card                           |
   | `location` | `inside`, `outside` or `anywhere`                         |
   | `category` | `active`, `creative`, `brainy`, `games` or `building`     |

3. Commit to `main`. The GitHub Action validates the file and redeploys in about a minute.

## Adding or removing chores

Tap **🧹 Chores** at the top of the app to switch from fun activities to chores. Chores live in **[`public/data/chores.json`](public/data/chores.json)** and only need an `id`, `title` and `emoji`:

```json
{ "id": "put-away-toys", "title": "Put away some toys", "emoji": "🧸" }
```

Run `npm run validate-activities` locally to check either file before committing.

### Why a JSON file?

For a static site on GitHub Pages, these were the realistic options:

| Option | Edit from | Pros | Cons |
| --- | --- | --- | --- |
| **JSON file in the repo** (chosen) | GitHub web editor or mobile app | Free, versioned, validated in CI, no extra services | Each edit triggers a ~1 minute redeploy |
| GitHub Gist (raw URL) | gist.github.com | Edit without redeploying | Raw URLs are CDN-cached for a few minutes; separate place to manage |
| Google Sheet published as CSV | Google Sheets (great on a phone) | Very easy for non-developers | Depends on Google; needs CSV parsing; publicly readable |
| GitHub Issues with a label | GitHub app | Nice UI, kids could "suggest" ideas | API rate limits (60 req/hr unauthenticated); overkill |
| Browser `localStorage` | In the app | Instant, no GitHub needed | Per device only, easy to lose |

The JSON file is the simplest and most reliable. The app also supports pointing at any other JSON URL with the same shape: set `VITE_ACTIVITIES_URL` (or `VITE_CHORES_URL`) at build time (for example to a Gist raw URL) and no code changes are needed.

## Deploying to GitHub Pages

1. Push this repo to GitHub.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Push to `main`. The workflow in `.github/workflows/deploy.yml` lints, tests, builds and publishes the site.

The site is served at the custom domain **https://activity.botanicodes.dev**, set in [`public/CNAME`](public/CNAME), so it builds with a base path of `/`. To serve from `https://<user>.github.io/<repo-name>/` instead, delete `public/CNAME` and set `BASE_PATH: /<repo-name>/` on the build step in the workflow.

Tip: on a phone or tablet, open the site and use "Add to Home Screen" so the kids can launch it like an app.

## Development

```bash
npm install
npm run dev        # start the dev server
npm test           # run tests
npm run lint       # lint (includes Bulletproof import rules)
npm run build      # production build
```

## Project structure

```
src/
  app/                 # app layer: providers, routes
  components/          # shared UI (button, spinner, layouts)
  config/              # env/config
  features/
    activities/        # the activity and chore picker feature
      api/             # data fetching (React Query + zod validation)
      components/      # picker, animated card, filter, spin button
      hooks/           # spin/cycle logic
      types/           # zod schemas and types
      utils/           # picking and spin timing helpers
  hooks/               # shared hooks
  lib/                 # api client, react-query, confetti, sound
  testing/             # test setup and helpers
  utils/               # shared helpers
```

ESLint enforces the Bulletproof React rules: kebab-case file names, and one-way imports (`shared → features → app`).

## Features

- 🧹 Fun / Chores switch (remembered between visits)
- 🎰 Slot-machine style cycling that slows down before landing
- 🎊 Confetti, wiggle animation and a "ta-da" sound on the final pick
- 🏠🌳 Inside / Outside filter (remembered between visits)
- 🔁 Never picks the same activity twice in a row
- 🔇 Sound toggle, and respects "reduce motion" accessibility settings
