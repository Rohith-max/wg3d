# WeGfit3D (WeGift3D)

This is a Next.js + React project for a 3D/gift customization storefront (WeGift3D). It contains pages for shop, customize, cart, wishlist, and other UI components.

## Quick start

Requirements:
- Node.js (LTS recommended)
- pnpm (optional) or npm

Install dependencies:

For pnpm (recommended if you use pnpm lockfile):

```powershell
pnpm install
```

Or with npm:

```powershell
npm install
```

Run the development server:

```powershell
pnpm dev
# or
npm run dev
```

Build for production:

```powershell
npm run build
npm start
```

## Project structure

- `app/` - Next.js app routes and pages
- `components/` - Reusable UI components and primitives
- `lib/` - Utilities, types and context (cart, products)
- `public/` - Static assets
- `styles/` - Global styles

## Notes
- This repo uses Next 16 and React 19 based on the `package.json` in the project root. Adjust Node.js version and other environment settings as needed.

## Remote repository
This local copy is intended to be pushed to: https://github.com/Sreejith-nair511/WeGfit3D_carting

If the push requires authentication, follow GitHub's instructions to set up an access token or SSH key and push again.

---

If you'd like, I can also add a minimal `.gitignore` (node_modules, .next, .env) before committing. Tell me if you want that included.


## Seller side UI Setup
   1. in the terminal type `npm install`
   2. after the installation is done type `npm run dev` in the terminal
   3. there should a Local: http://localhost:3000 shown in the terminal, hold the ctrl key and click on the link.
   4. the website should be visible, then click on the url showing http://localhost:3000 and after 3000 type `/seller` it should look like http:localhost:3000/seller this should open the seller dashboard
   5. the password is `admin123` and click on login, there u can view the order requests, add or edit or remove new products, upload product images, etc. and then click on update/submit product
   6. any changes made on the seller page will be directly visible on wg3d.vercel.app, the seller page is not accessible on the deployed webpage, it is only accessible on through this method, maitaining security and visibility.