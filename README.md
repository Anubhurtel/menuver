# Menuver – Restaurant Ordering PWA

A mobile-first restaurant ordering application built with Angular 15, PrimeNG 15, TypeScript and SCSS.

## Features
- Responsive restaurant home page and menu
- Search and category filtering
- Food details and add-to-cart
- Cart quantity management and LocalStorage persistence
- Delivery and pickup checkout
- Reactive form validation
- Local order confirmation
- Angular service worker and PWA manifest

## Requirements
- Node.js 18.x (recommended)
- npm 8+
- Angular CLI 15 (optional; the local CLI is installed with dependencies)

## Run locally
```bash
npm install
npm start
```
Open http://localhost:4200.

## Production build
```bash
npm run build:prod
```
Deploy the contents of `dist/menuver` to a static host. Configure SPA fallback/rewrite to `/index.html`.

## PWA testing
Service worker registration is enabled in the production build. Serve the production output over HTTPS (or localhost), then use the browser's install option. The app shell and bundled assets are cached; order placement is a local demo and does not sync to a restaurant server.

## Demo limitations
- No backend, authentication or real payment processing.
- Orders and cart are stored in the current browser's LocalStorage.
- Prices, delivery fee and tax are demo values and should be changed to match a real restaurant.
