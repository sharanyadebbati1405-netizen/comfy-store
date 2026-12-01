# Comfy Store (Frontend)

A responsive furniture store front end built with **HTML, CSS and vanilla JavaScript (ES modules)**. It has no framework, build step or dependencies. All rendering, filtering and cart logic runs in the browser.

## Pages

| Page | File | Script | What it shows |
| --- | --- | --- | --- |
| Home | `index.html` | `index.js` | Hero banner and the featured products |
| Products | `products.html` | `src/pages/products.js` | Full product grid with search, company and price filters |
| Single Product | `product.html?id={id}` | `src/pages/product.js` | Product image, company, price, color swatches, description, add to cart |
| About | `about.html` | `src/pages/about.js` | "Our history" section and a 3D "Why Comfy" card carousel |

Every page shares the same **navbar** (with user menu), **mobile sidebar**, **cart sidebar** and **footer**.

## UI Features

- **Product cards**: image, name and price, with hover icons to view details or add to cart
- **Filters** (products page)
  - Search: case-insensitive "starts with" match on the product name
  - Company: buttons generated from the product list (`all`, `ikea`, `marcos`, `caressa`, `liddy`)
  - Price: range slider whose maximum is set from the most expensive product
  - Shows "sorry, no products matched your search" when nothing matches
- **Cart sidebar**: add, increase, decrease and remove items, with a live item count in the navbar and a running total. It opens automatically when you add an item.
- **3D card carousel** (about page): 5 cards on a rotating ring, each with a product image
  - spins continuously from page load and pauses while hovered, so cards are easy to click
  - cards use the store's orange/brown theme colours
  - controls: arrows, dots, drag/swipe, and the ← / → keys. The ring snaps to a card, then resumes spinning after 3 seconds.
  - tap a side card to bring it to the front, then tap the front card to flip it (details plus a "shop now" link)
- **User menu**: hovering (or tapping) the user icon in the navbar shows **Login** and **Sign Up**. Each opens a modal with that form.
  - animated tabs to switch between the forms
  - inline validation, a show/hide password toggle and a password strength meter
  - when signed in, a green dot appears on the icon and the menu shows the user's name and email, "my cart" and "logout"
  - frontend only: there is no backend yet, so submitting just saves the name and email (never the password) in `localStorage`
- **Footer**: brand, social links, page links, contact details and a newsletter form (validated, with a confirmation toast)
- **Toast notifications** for login, sign up, logout and newsletter
- **Responsive navigation**: on small screens the nav links collapse into a hamburger menu that opens a sidebar
- **Loading and error states**: "loading..." overlays while data loads, and friendly error messages if a request fails

## Getting Started

ES modules must be served over HTTP; opening the files with `file://` won't work.

```bash
# VS Code "Live Server" extension (port 5501, see .vscode/settings.json)
# or
npx serve .
```

Then open `http://localhost:5501/index.html`.

## Project Structure

```
final/
├── index.html / products.html / product.html / about.html
├── index.js              # home page entry
├── styles.css            # all styles
├── images/               # logos + hero background
└── src/
    ├── global.js         # shared on every page (sidebar, cart, user menu, footer)
    ├── auth.js           # user dropdown + login / sign up modal
    ├── footer.js         # renders the footer + newsletter form
    ├── toast.js          # toast notifications
    ├── aboutCarousel.js  # 3D card carousel on the about page
    ├── utils.js          # API URLs, getElement, formatPrice, localStorage helpers
    ├── fetchProducts.js  # loads the product list
    ├── store.js          # product store (formatProduct, setupStore, findProduct)
    ├── displayProducts.js# renders product cards
    ├── toggleSidebar.js  # mobile sidebar open/close
    ├── cart/             # toggleCart, setupCart, addToCartDOM
    ├── filters/          # search, companies, price
    └── pages/            # products, product, about entry scripts
```

## Data Source (APIs consumed)

The frontend reads product data from a public, read-only REST API. It needs no API key. The URLs are defined in [src/utils.js](src/utils.js).

| Purpose | Endpoint | Used by |
| --- | --- | --- |
| All products | `GET https://www.course-api.com/javascript-store-products` | Home and Products pages |
| Single product | `GET https://www.course-api.com/javascript-store-single-product?id={id}` | Single Product page |

On the frontend, each product is turned into this shape (`formatProduct` in [src/store.js](src/store.js)):

```js
{ id, featured, name, price, company, colors, image }
```

- `price` is in **cents** and is displayed with `formatPrice()` (`999` is `$9.99`)
- `image` is the large thumbnail URL
- the single product page also shows `description`

### Browser storage (`localStorage`)

| Key | Contents | Purpose |
| --- | --- | --- |
| `store` | Product list | Products page loads instantly after the first visit |
| `cart` | `{ id, name, price, image, amount }[]` | Cart persists across pages and reloads |
| `user` | `{ name, email }` | Signed-in user shown in the navbar menu |

## Product Catalog (as displayed)

| Name | Company | Price | Featured |
| --- | --- | --- | --- |
| high-back bench | ikea | $9.99 | ✅ |
| albany table | marcos | $79.99 | |
| accent chair | caressa | $25.99 | |
| wooden table | caressa | $45.99 | |
| dining table | caressa | $6.99 | |
| sofa set | liddy | $69.99 | |
| modern bookshelf | marcos | $8.99 | |
| emperor bed | liddy | $21.99 | |
| utopia sofa | marcos | $39.95 | ✅ |
| entertainment center | liddy | $29.98 | ✅ |
| albany sectional | ikea | $10.99 | |
| leather sofa | liddy | $9.99 | |

## Assets

### Local (`images/`)

| File | Size | Used for |
| --- | --- | --- |
| `logo-white.svg` | ~11 KB | Navbar logo on the home page (over the dark hero) |
| `logo-black.svg` | ~11 KB | Navbar logo on the other pages |
| `main-bcg.jpeg` | ~75 KB | Home hero background and placeholder on the product page |

### External

| Asset | Source |
| --- | --- |
| Font Awesome 5.14.0 icons | cdnjs (`<link>` in each HTML page) |
| Kaushan Script font (slanted headings) | Google Fonts (imported in `styles.css`) |
| Playfair Display font (carousel card titles) | Google Fonts (imported in `styles.css`) |
| Product images | `https://course-api.com/images/store/product-{1..12}.jpeg` |

## Tech Stack

- HTML5 and CSS3 (custom properties, flexbox, grid, media queries)
- Vanilla JavaScript: ES modules, `fetch`, `async/await`, event delegation
- `localStorage` for the cart and product cache
- Font Awesome and Google Fonts
