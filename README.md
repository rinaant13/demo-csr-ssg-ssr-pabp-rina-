# Rina Natalia 🛒

A modern product & recipe discovery web application built with **Next.js 14**, demonstrating SSG, SSR, and CSR rendering strategies with a beautiful Espresso & Cool Blue design palette.

## 🎨 Design Palette (Espresso Walk & Cool Blue Trend)

| Name | Hex |
|------|-----|
| Chambray | `#79A3C3` |
| Espresso | `#3A2119` |
| Glacier | `#D2E2EC` |
| Bisque | `#EBCDB7` |
| Clay | `#957662` |

## 🚀 Features

### Rendering Techniques
- **SSG (Static Site Generation)** — Home page & Recipes: built at compile time, ISR enabled
- **SSR (Server-Side Rendering)** — Product detail pages: rendered per request
- **CSR (Client-Side Rendering)** — Products list: live search, filter & pagination in-browser

### State Management
- **Context API** — Shopping cart shared across all pages using `CartContext`
- **useReducer** — Cart reducer for ADD, REMOVE, INCREMENT, DECREMENT, CLEAR
- **useState** — Search, filter, quantity, tab and gallery state
- **useMemo** — Memoized sorted products list for performance

### Performance Optimizations
- Image lazy loading (`loading="lazy"`)
- `useMemo` for computed/derived data
- ISR (Incremental Static Regeneration)
- Skeleton loaders for loading state
- `memo()` wrapping on `ProductCard`

### UX Enhancements
- Responsive design (mobile → tablet → desktop)
- Animated hero with blob morphing
- Smooth page transitions
- Sticky navbar with blur backdrop
- Loading skeletons
- Error states with retry
- Interactive recipe accordion

## 🛠 Tech Stack

- **Next.js 14** (Pages Router)
- **React 18**
- **SWR** (ready to use)
- **DummyJSON API** — products, recipes
- **CSS Modules**
- **Google Fonts** — Playfair Display + DM Sans

## 📦 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📄 Pages

| Route | Rendering | Description |
|-------|-----------|-------------|
| `/` | SSG + ISR | Home with featured products |
| `/products` | CSR | Search, filter, paginate products |
| `/products/[id]` | SSR | Product detail with reviews |
| `/recipes` | SSG + ISR | Recipe collection with accordion |
| `/cart` | CSR | Cart managed by Context API |
| `/about` | SSG | Tech stack & rendering map |

## 📡 API

All data from [dummyjson.com](https://dummyjson.com) — free, public REST API.
