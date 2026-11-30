<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/avelore-banner.svg">
    <img src="docs/avelore-cover.gif" width="100%" alt="Maison Avelore Indian fine jewellery. The animated cover fades between bridal gold, temple jewellery and an emerald Kundan choker.">
  </picture>
</p>

<h1 align="center">Maison Avelore</h1>

<p align="center">Indian bridal jewellery, temple gold and Kundan, with occasionwear to complete the look.</p>

<p align="center">
  <a href="#the-collections"><strong>View the collections</strong></a>
  &nbsp;·&nbsp;
  <a href="#the-kundan-edit"><strong>Explore Kundan</strong></a>
  &nbsp;·&nbsp;
  <a href="#run-locally"><strong>Run locally</strong></a>
  &nbsp;·&nbsp;
  <a href="#project-map"><strong>Explore the code</strong></a>
</p>

## The collections

<table>
  <tr>
    <td width="33.33%"><img src="public/images/jewel-140.jpg" width="100%" alt="Gold wedding choker with matching earrings"></td>
    <td width="33.33%"><img src="public/images/jewel-52.jpg" width="100%" alt="The Nocturne Column Gown in black satin"></td>
    <td width="33.33%"><img src="public/images/jewel-60.jpg" width="100%" alt="The Dune Linen Suit in ivory"></td>
  </tr>
  <tr>
    <td><strong>Fine Jewellery · 180 pieces</strong><br>Temple gold, bridal haars, Kundan, mangalsutras, diamonds and pearls.</td>
    <td><strong>Women · 72 pieces</strong><br>Evening gowns, day dresses, silk separates and tailoring.</td>
    <td><strong>Men · 72 pieces</strong><br>Linen suits, kurtas, waistcoats, shirts and knitwear.</td>
  </tr>
</table>

All **324 demo products** are priced in INR. Ready-to-wear includes fabric and care details, selectable sizes, and colour and length variants. Campaign and product photography is bundled with the project.

## The Kundan edit

<table>
  <tr>
    <td width="33.33%"><img src="public/images/jewel-149.jpg" width="100%" alt="Mehrab choker with emerald-green accents"></td>
    <td width="33.33%"><img src="public/images/jewel-173.jpg" width="100%" alt="Chandrika crescent earrings with green drops"></td>
    <td width="33.33%"><img src="public/images/jewel-214.jpg" width="100%" alt="Aangan bridal set with ruby-red accents"></td>
  </tr>
  <tr>
    <td><strong>Chokers &amp; haars</strong></td>
    <td><strong>Jhumkas &amp; chandbalis</strong></td>
    <td><strong>Bridal sets &amp; ornaments</strong></td>
  </tr>
</table>

The collection has **116 pieces**, including 112 designs across 14 jewellery types. Browse pearl, emerald-green, ruby-red and rose-pink accents across chokers, bangles, maang tikkas, passas, naths, hathphools and more.

## From collection to checkout

| Explore | Select | Place a demo order |
| --- | --- | --- |
| Search across jewellery and clothing. Filter by category, material and price. | Browse the gallery, choose a size and discover jewellery pairings. | Review discounts and shipping, then submit a sample delivery address. |
| Sort by price, recency or popularity. | Save favourites and build a shared shopping bag. | View a confirmation with an order reference. |

The wishlist and bag persist in the browser via `localStorage`. Checkout, contact and newsletter interactions run locally with sample data. Checkout does not request payment details.

## Run locally

Use Node.js **20.19+** or **22.12+** with npm.

```bash
git clone https://github.com/Senakansha/jwellery-website.git
cd jwellery-website
npm ci
npm run dev
```

Open the local URL printed by Vite. To check TypeScript and preview the production bundle:

```bash
npm run build
npm run preview
```

## Project map

| Path | What you’ll find |
| --- | --- |
| [src/data.ts](src/data.ts) · [src/edits.ts](src/edits.ts) | Collection copy, product data and apparel variants |
| [src/kundan.ts](src/kundan.ts) | Kundan designs, jewellery types and stone accents |
| [src/catalog.tsx](src/catalog.tsx) | Collection pages, search, filters and product details |
| [src/store.tsx](src/store.tsx) | Bag, wishlist, shipping, discounts and browser persistence |
| [src/home.tsx](src/home.tsx) · [src/pages.tsx](src/pages.tsx) | Homepage, checkout and client care |
| [src/styles.css](src/styles.css) | Design tokens and responsive layouts |
| [public/images](public/images) | Local campaign and product photography |

<p align="center"><small>React · TypeScript · Vite · Tailwind CSS · React Router · Lucide · Framer Motion</small></p>
