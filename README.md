<p align="center">
  <img src="docs/avelore-banner.svg" alt="Maison Avelore — Fine Jewellery and Ready-to-Wear" width="100%">
</p>

# Maison Avelore

A luxury storefront demo for fine jewellery and ready-to-wear. Browse by collection, style an outfit with jewellery, and take a sample order from discovery through checkout.

<p align="center">
  <img src="public/images/hero.jpg" alt="Maison Avelore gold jewellery campaign" width="100%">
</p>

## The catalogue

| Department | Products | Highlights |
| --- | ---: | --- |
| Fine Jewellery | 52 | Gold and diamond jewellery, bridal sets, pearls, emeralds, signets, and cufflinks |
| Women | 72 | Evening gowns, midi dresses, tailoring, silk blouses, and skirts |
| Men | 72 | Suits, jackets, kurtas, waistcoats, shirts, and knitwear |

The catalogue contains **196 demo products** priced in INR. Ready-to-wear includes selectable sizes, fabric and care details, and colour and length variants. Product and campaign imagery is bundled locally.

## The shopping experience

- Search across jewellery and clothing. Filter by category, material, or price, then sort by price, recency, or popularity.
- Explore product galleries, select sizes and quantities, and discover jewellery pairings on apparel pages.
- Save favourites and manage a shared shopping bag. Both persist in the browser with `localStorage`.
- Review discounts and shipping, then place a sample order through demo checkout. Checkout, contact, and newsletter interactions run locally. Use sample information during testing.

## Run locally

Use Node.js 20.19+ or 22.12+.

```bash
npm ci
npm run dev
```

Open the URL printed by Vite. To build and preview the production bundle:

```bash
npm run build
npm run preview
```

## Project structure

| Path | Contents |
| --- | --- |
| [src/data.ts](src/data.ts) and [src/edits.ts](src/edits.ts) | Products, categories, collections, and apparel variants |
| [src/catalog.tsx](src/catalog.tsx) | Collection pages, search, filters, and product details |
| [src/store.tsx](src/store.tsx) | Shopping bag, wishlist, persistence, discounts, and shipping |
| [src/home.tsx](src/home.tsx) and [src/pages.tsx](src/pages.tsx) | Homepage, checkout, and client-care pages |
| [src/styles.css](src/styles.css) | Design tokens and responsive layouts |
| [public/images](public/images) | Local campaign and catalogue photography |

Built with React, TypeScript, Vite, Tailwind CSS, React Router, Lucide, and Framer Motion. The storefront is a frontend demo with static data and sample order confirmation.
