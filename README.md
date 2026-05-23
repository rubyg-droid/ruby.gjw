# Ruby Gems and Jewellery Works — Website

A professional business portfolio website for **Ruby Gems and Jewellery Works**, a
wholesale gold jewellery manufacturer. The site showcases the company's collections
and craftsmanship and converts retailer/wholesaler interest into trade enquiries.

Built with **Next.js (App Router)**, **TypeScript** and **Tailwind CSS v4**.

## Getting started

```bash
npm install
npm run dev      # development server at http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint     # ESLint
```

## Pages

| Route          | Page                                            |
| -------------- | ----------------------------------------------- |
| `/`            | Home — hero, collections, trust, services, etc. |
| `/about`       | Company story, values, founder                  |
| `/collections` | The gold jewellery collections                  |
| `/services`    | Manufacturing services and process              |
| `/contact`     | Enquiry form, contact details, map              |

## Editing site content

**All business copy and details live in one file: [`content/site.ts`](content/site.ts).**
Components read from it, so you never need to touch component code to update text.

Look for items marked `// TODO` and replace them with the real information:

- Founding year, address, phone, WhatsApp number, email
- Instagram / Facebook links and the Google Maps embed location
- Headline statistics (years, designs, partners, artisans)
- Founder name and role

### Enquiry form delivery

The contact form's behaviour is controlled by `formEndpoint` in `content/site.ts`:

- **Empty (default):** opens the visitor's email app with the enquiry pre-filled
  (`mailto:` fallback — no backend required).
- **Set to a form-handler URL** (e.g. [Formspree](https://formspree.io) or
  [Web3Forms](https://web3forms.com)): submissions are POSTed silently to that service.

### Images

The site uses real jewellery photography (currently Unsplash stock) set via URLs
in `content/site.ts` — the `images` block (hero, about, Instagram) and each
collection's `image` field. Replace those URLs with the company's own
photography; local files can be placed in `public/` and referenced as
`/photo.jpg`. If a collection's `image` is removed, its card automatically falls
back to an on-brand placeholder graphic.

Remote image hosts are allowlisted in `next.config.ts` (`images.remotePatterns`) —
add a host there if you load images from a new domain.

## Project structure

```
app/             Routes (App Router), layout, global styles
components/      Reusable UI components
content/site.ts  Single source of truth for all site content
public/          Static assets (add real images here)
```

## Design system

- **Palette:** antique gold, ink, cream and maroon — defined as tokens in
  `app/globals.css` (`@theme`).
- **Typography:** Cormorant Garamond (display serif) + Outfit (sans), loaded via
  `next/font`.
- Fully responsive, accessible (semantic HTML, ARIA labels, keyboard focus,
  reduced-motion support) and performance-minded (static rendering, lazy media).
