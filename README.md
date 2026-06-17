# ElectRent

Premium electronics rental platform built with React 18, Vite, and Tailwind CSS.

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Tech Stack

- **React 18** with React Router v6
- **Vite** for fast dev/build
- **Tailwind CSS v3** with custom brand tokens
- **Zustand** for cart and user state
- **Tabler Icons** (CDN webfont)
- **Google Fonts** — Inter + DM Sans

## Pages

| Route | Page |
|-------|------|
| `/` | Home |
| `/browse` | Browse with filters |
| `/item/:id` | Item Detail |
| `/cart` | Cart |
| `/checkout` | Checkout (3-step) |
| `/order-success` | Order Confirmation |
| `/account` | Account Dashboard |
| `/login` | Login / Signup |
| `/about` | About |
| `/faq` | FAQ |
| `/contact` | Contact |
| `/damage-policy` | Damage Policy |
| `/request` | Request a Product |

## Project Structure

```
src/
  components/   Navbar, GlassCard, ProductCard
  pages/        One file per route
  store/        cartStore.js, userStore.js
  data/         products.js (mock data)
  index.css     Tailwind + glass utility classes
  App.jsx       Router setup
  main.jsx      Entry point
```

## Design Tokens

- **Primary:** `#0F2D5C`
- **Secondary:** `#1E4A8C`
- **Background:** `#f3f4f6`
- **Font Nav:** Inter
- **Font Body:** DM Sans
- **Glass card:** `rgba(255,255,255,0.68)` + `backdrop-blur(20px)`
