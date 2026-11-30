# Fabrico — Woven & Tactile Fashion Store

An editorial luxury menswear and womenswear storefront built with **React (Vite)**, **Tailwind CSS**, and **React Router**. Designed around the tactile feel of natural textiles—linen paper-grain textures, diagonal twill bands, dashed stitch borders, gold thread dividers, and an animated over-under woven-grid hero motif.

---

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Project Structure

```text
src/
  assets/            static assets and icons
  components/
    common/          Button, Input, Modal, Drawer, Logo, Badge, WovenGrid
    layout/          Header, Footer, Layout
    product/         ProductCard, ProductGrid, Filters, Gallery
    cart/            CartDrawer, CartItem
    admin/           ProductForm, ProductTable
  config/            adminConfig.js (demo admin credentials)
  context/           CartContext, ProductsContext, AuthContext
  data/              products.js (26 curated seed garments)
  hooks/             useLocalStorage, useProducts, useCart, useReveal, useDocumentTitle
  pages/             Home, Products, ProductDetails, Cart, Checkout, About, Contact, Admin, NotFound
  styles/            global.css (Tailwind @theme tokens & textile utilities)
  utils/             formatPrice, validators, helpers
```

---

## Editing Products & Admin Portal

### 1. Via the Atelier Admin (`/admin`)
Navigate to `/admin` in the browser to add, edit, or delete garments without touching code.

- **Demo Username:** `fabrico-admin`
- **Demo Password:** `Atelier2026!`
- **Note:** Credentials live in `src/config/adminConfig.js` for frontend demonstration only. Real authentication requires a secure backend.
- **Persistence:** Admin changes are stored in your browser's `localStorage` (`fabrico_custom_products_v1`) and merged seamlessly with the catalog. Because `localStorage` is browser-only, a real backend database is required to share catalog updates across devices. Use **Reset to Sample Data** in the admin header to restore the default 26 items.

### 2. Via Seed Data (`src/data/products.js`)
Edit `src/data/products.js` directly to update the permanent default catalog, sizes, colors, or local `/images/*.jpg` paths.

---

## Deployment (Vercel / Netlify)

1. Push this repository to GitHub (see commands below if not yet pushed).
2. Connect the repository in **Vercel** or **Netlify** (free tier):
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
3. Add an SPA redirect rule if needed (Netlify: `/* /index.html 200`; Vercel handles Vite React Router automatically or via `vercel.json`).
4. To connect a custom domain (e.g. `fabrico.store` or `fabrico.shop`), add it under **Project Settings → Domains** and point your registrar's `A` / `CNAME` records to Vercel or Netlify.
