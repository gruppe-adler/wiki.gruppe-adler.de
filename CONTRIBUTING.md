# Contributing Guide

## Overview

This Wiki is built with [VitePress](https://vitepress.dev/).

## Quick Start

First, install the dependencies:
```
npm ci
```

To the start the development server use:
```
npm run docs:dev
```

To build for production use
```
npm run docs:build
```
To preview the production build use
```
npm run docs:preview
```

## Configuration
The `docs/.vitepress/` directory includes the whole configuration for the Wiki.

### `config.ts`
The `config.ts` file includes the core configuration. This includes title, description, navigation, search and much more. For more info refer to VitePress's documentation of the [site config](https://vitepress.dev/reference/site-config) and the [default theme config](https://vitepress.dev/reference/default-theme-config).

It also generates the service worker (`/service-worker.js`) after each build. Do not rename that file: browsers of returning visitors look for updates of the wiki at this URL.

### `pages.data.ts`
Reads the pages of all categories. Used for the sidebar and for the `/wiki-index` page, which lists all pages.

### `sqf.ts`
Syntax highlighting for SQF code blocks.

### `theme/`
The `theme/` directory includes our custom theme. The theme is built on top of (extends) the default theme and only does a few things differently / extra:
- Custom 404 Page
- Added `LandingPage`-Layout
- Added `GradGitHubLink`-Component (see below)
- Added Gruppe Adler Navbar
- Added list of contributors below each page
- Added popup which informs about new content
- Links with the prefix `/de/` redirect to the page without the prefix. Until September 2021 the wiki supported multiple languages and all links had that prefix.
- Overwrite colors to match our branding ([docs](https://vitepress.dev/guide/extending-default-theme#customizing-css))
- Added _Oswald_ and _Source Sans Pro_ fonts

### `docs/public/`
The `docs/public/` directory includes all files which will just be copied over to the built directory, like the [Web App Manifest](https://developer.mozilla.org/en-US/docs/Web/Manifest) and Favicon.

#### `GradGitHubLink`-Component
The `GradGitHubLink`-Component adds a link to the GitHub repository configured in `docs/.vitepress/repo.ts`. You just need to pass the relative path to the `link`-Prop. The Component automatically prepends the repository. Additionally, you can access the docs directory and branch within your link:
- `:dir` will automatically be replaces by the `DOCS_DIR` value
- `:branch` will automatically be replaces by the `DOCS_BRANCH` value

```md
<GradGitHubLink link="/new/:branch/:dir/bastelstube">Neue Unterseite erstellen</GradGitHubLink>
```
will be replaced with:
```md
[Neue Unterseite erstellen](https://github.com/gruppe-adler/wiki.gruppe-adler.de/new/master/docs/bastelstube)
```

## GitHub Pages and Actions
This repository is automatically deployed to GitHub Pages via GitHub Actions. Every commit (any branch) triggers a build. Additionally, pushes to the `master` branch will also trigger a deployment to GitHub Pages.