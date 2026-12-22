# HATECOFFEE

An immersive specialty-coffee storefront built with React, TypeScript, and Three.js. Explore the coffee collection, preview products, and manage a shopping bag alongside an animated 3D coffee scene.

## Features

- Responsive, single-page storefront with animated sections and product cards
- Interactive 3D coffee cup rendered with React Three Fiber and Three.js
- Product quick view and shopping cart with quantity controls
- Shopping cart saved in browser `localStorage`
- Product catalog and store content maintained locally in the app
- Docker production image served by Nginx

## Getting started

### Requirements

- Node.js 20 or later
- npm

### Install and run

From the project directory:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (by default, `http://localhost:5173`). The dev server is configured to listen on the network interfaces as well, which can be useful for testing on another device.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check the TypeScript project and create a production build |
| `npm run preview` | Serve the built app locally for a production-style check |

The production files are written to `dist/`.

## Docker

Build and run the production image from the project directory:

```bash
docker build -t hatecoffee-3d .
docker run --rm -p 8081:80 hatecoffee-3d
```

Visit `http://localhost:8081`. The image builds the app with Node.js and serves the static output with Nginx, including a fallback for single-page app routes.

## Project structure

```text
src/
  components/       Shared UI such as the navbar, cart, and product cards
    3d/             Three.js / React Three Fiber scene components
  context/          Shopping cart state and persistence
  data/             Product catalog
  sections/         Homepage sections
public/             Static assets
index.html          HTML entry point and page metadata
vite.config.ts      Vite and build configuration
Dockerfile          Production container build
nginx.conf          Static hosting and SPA routing configuration
```

## Editing the storefront

- Update product details in `src/data/products.ts`.
- Compose or reorder homepage content in `src/App.tsx`; individual page sections live in `src/sections/`.
- Adjust shared components and cart behavior in `src/components/` and `src/context/StoreContext.tsx`.
- Change the 3D scene in `src/components/3d/`.

## Demo limitations

This project is a frontend demo and does not connect to a commerce or email service. Cart contents are stored only in the current browser; the checkout button does not place an order, and the newsletter form does not submit or store email addresses. No API keys or environment variables are required.
