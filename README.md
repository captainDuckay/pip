# Pip

A learning game for a child of about three. Pip the chick hatches from an egg and asks for everything out loud, in English or Danish. It is drawn in tiles with [Relief](https://github.com/captainDuckay/relief).

Play it at [captains-chest.com/relief/pip](https://captains-chest.com/relief/pip/).

There are 144 levels in twelve lands: words, shapes, counting, colours, sizes, memory, patterns, puzzles, sounds, first writing, tidying up, and a party with all of it. Every level is an egg that hatches when it is done.

- Nothing needs reading, and nothing can be lost.
- When something is hard, the next round gets easier.
- What is done stays on the device. Nothing is sent anywhere.
- Hold the "Grown-ups" button to choose the language, turn off voice or sounds, open every level, or let Pip get sleepy after a while.

Pip speaks with the voices of the device. Without a voice for the language, the line is only shown as text.

## Run it

[Get a token for Relief](#get-relief) first, once.

```sh
npm install
npm start                # the game at http://localhost:4200
npm run storybook        # every screen and game on its own at http://localhost:6006
```

## What's here

| Path                                        | What it is                                                       |
| ------------------------------------------- | ---------------------------------------------------------------- |
| `src/app/lands`                             | The levels, as tables in `lands.ts`                              |
| `src/app/rounds`                            | Deals the rounds of a level, in plain TypeScript                 |
| `src/app/games`                             | The eight ways to play                                           |
| `src/app/talk`                              | Everything Pip says, in English and Danish                       |
| `src/app/sound`                             | Sounds from the browser's synthesizer, and the choice of a voice |
| `src/app/art`, `src/app/cards`              | The pictures                                                     |
| `src/app/progress`                          | What the game remembers                                          |
| `src/app/start`, `home`, `land`, `level`, … | The screens                                                      |

## Checks

```sh
npx vp check                      # format, lint and types
npx ng test --watch=false         # unit tests
npx storybook tools test run      # every story, its play function and accessibility checks
npx ng build                      # production build
```

[CI](.github/workflows/ci.yml) runs all of them on every push.

## Get Relief

[Relief](https://github.com/captainDuckay/relief) comes from GitHub Packages, which asks for a token even for a public package. [Make a classic token with only `read:packages`](https://github.com/settings/tokens/new?scopes=read:packages&description=npm) and add it to the `.npmrc` of your home folder, never to this project:

```ini
//npm.pkg.github.com/:_authToken=YOUR_TOKEN
```

## Hosting

When the checks pass, CI deploys the build to the Cloudflare Pages project `relief-pip`. Every branch gets a preview at `<branch>.relief-pip.pages.dev/relief/pip/`. On `main`, the proxy Worker in [`deploy/proxy`](deploy/proxy) serves the production deployment at [captains-chest.com/relief/pip](https://captains-chest.com/relief/pip/). Its route is more specific than the one of [Relief](https://github.com/captainDuckay/relief) at `/relief`, so it wins.

It needs what Relief needs in the settings of the repository:

- Variable `CLOUDFLARE_ACCOUNT_ID`: the Cloudflare account ID. Without it, deployment is skipped.
- Secret `CLOUDFLARE_API_TOKEN`: an API token with **Account › Cloudflare Pages: Edit**, **Account › Workers Scripts: Edit** and **Zone › Workers Routes: Edit** on `captains-chest.com`.

## Licence

[MIT](LICENSE)
