# Fabrico — Design Research & Direction Notes

## 1. Benchmark Study (6–8 Editorial & Modern Fashion Stores)

Before designing Fabrico, we analyzed eight leading contemporary fashion e-commerce experiences: **COS, Arket, Everlane, Reformation, Zara, Mango, SSENSE, and Aritzia**.

### What Works Across Leading Stores

| Store | Strengths | Key UX Pattern |
| :--- | :--- | :--- |
| **COS** | Architectural minimalism, generous whitespace, high-contrast editorial typography paired with clean sans-serif UI. | 2–3 column breathable grids; subtle image crossfades; collapsible filter drawers. |
| **Arket** | Tactile material focus, Scandinavian calm, structured category hierarchy, clear fabric composition notes. | Top-bar/drawer filters with subtle counts; tall portrait aspect ratios (3:4). |
| **Everlane** | Radical transparency, clean product storytelling, high-converting slide-out cart drawer. | Free-shipping progress indicator in cart drawer; clear inline quantity & size controls. |
| **Reformation** | Warm, romantic editorial tone, lifestyle-driven photography, sustainability badges. | Descriptive garment naming; serif headings paired with crisp sans-serif pricing. |
| **Zara** | Full-bleed lookbook immersion, dynamic hover transitions, low-friction quick-shop. | Editorial hero framing with minimal text overlay; hover-revealed secondary angles. |
| **Mango** | Interactive color swatches directly on product cards, balanced 3–4 column grid. | Hovering or clicking a swatch previews the colorway without leaving the grid. |
| **SSENSE** | Sharp, gallery-like product presentation, zero visual clutter, crisp alignment. | High-contrast borders, ultra-clean metadata hierarchy, fast-scanning typography. |
| **Aritzia** | Elevated everyday luxury, muted warm neutrals instead of harsh pure black, clear size availability. | Soft charcoal typography (`#1A1A1A`), hover secondary angle + subtle stock/size cues. |

---

## 2. Pattern-by-Pattern Breakdown & How Fabrico Does It Better

### A. Hero Section
- **Industry Pattern:** Full-bleed photography with a single concise headline and understated CTA link (COS, Zara). Avoids noisy carousels.
- **How Fabrico Does It Better:** Fabrico introduces a signature **woven-grid motif**—an architectural over-under lattice of charcoal (`#1A1A1A`) vertical warp threads and muted gold (`#B08D57`) horizontal weft threads that draw in smoothly on load. Paired with warm editorial photography on a cream (`#F7F3EE`) canvas, it immediately communicates *fabric and craft* before a single word is read, while maintaining high contrast and instant legibility.

### B. Grid Density & Product Cards
- **Industry Pattern:** 3–4 columns on desktop, 2 on tablet, 1–2 on mobile with tall 3:4 portrait aspect ratios and generous whitespace (COS, Aritzia).
- **How Fabrico Does It Better:** We use a calm, breathable 3-column desktop grid (2-column on mobile/tablet) with sharp 0–2px corners, `1px` `#E6DFD5` hairlines, and a tactile **fabric-draw-closer zoom** on hover (`scale(1.04)` with smooth cubic-bezier easing) plus secondary image crossfade when available. Color swatches sit cleanly beneath the title and update the card preview or link directly to that colorway.

### C. Filters & Search
- **Industry Pattern:** Collapsible filter drawers or clean horizontal filter bars with URL persistence and active filter pills (COS, Arket).
- **How Fabrico Does It Better:** Full URL query-param synchronization (`?gender=women&category=knitwear&size=M&sort=price-asc`) so filtered views are shareable and bookmarkable. Desktop uses a clean, structured sidebar/bar with thin gold thread dividers; mobile uses a smooth slide-in filter drawer with active pill chips and a one-click "Clear all" reset.

### D. Cart Drawer & Checkout
- **Industry Pattern:** Right-side slide-in drawer with instant feedback on "Add to Bag" (Everlane).
- **How Fabrico Does It Better:** Our Cart Drawer opens smoothly on add, includes a subtle **gold-thread progress bar** toward complimentary shipping, inline quantity steppers, size/color metadata, and an empty state framed with a delicate diagonal twill pattern. Both the drawer and the dedicated `/cart` page stay synced via `localStorage`.

### E. Typography & Tactile Palette
- **Industry Pattern:** High-contrast serif + neutral sans-serif pairing (Reformation, COS) with soft charcoal text (Aritzia).
- **How Fabrico Does It Better:** **Playfair Display** for editorial headings and the Fabrico seal, paired with **Inter** for tracked uppercase navigation, buttons, and body copy. All surfaces use warm cream (`#F7F3EE`), crisp white (`#FFFFFF`), sand (`#D8C9B6`), and muted gold (`#B08D57`) accents—enhanced with a <5% opacity linen paper-grain texture, subtle diagonal twill bands, dashed "stitch" borders, and animated gold thread underlines on links. Every foreground/background pair meets WCAG AA contrast.
