# Comic Reader (PocketBase)

A simple comic hosting website template using SvelteKit and PocketBase.

> [!CAUTION]
> This app is still under active development and has not reached a stable state yet.
> Please do not use this template in production for any reason.

## Using this template

### Installation

Click the "Use this template" button in GitHub, or clone/download the source files to your PC.

Also, you'll need a copy of [PocketBase](https://pocketbase.io/docs/#:~:text=Download%20v0.42.3%20for%20Windows%20x64).

Download the `.zip` from the provided link and unzip to the root of your project. This means you need to place the *files* at the root, not the folder.

### Development

To begin development, open a terminal to the location where you copied the template files.

Run `pnpm i` or `npm i` to install required dependencies.

To start the main app development server, run: `pnpm dev` or `npm run dev`

To start the PocketBase server locally, run: `pnpm pb` or `npm run pb`

You may now begin making changes in the `/src` directory, as that is where most of the work will take place.

### Adding SvelteKit features

Add SvelteKit features to your project with `sv add`:

```sh
npx sv add
```

Here's a [list](https://svelte.dev/docs/cli/sv-add#:~:text=to%20install%20dependencies.-,Official%20add%2Dons,-Official%20add%2Dons) of official SvelteKit integrations.

### Building

To create a production version of your app, run: `pnpm build` or `npm run build`

You can preview the production build with `pnpm preview` or `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.
