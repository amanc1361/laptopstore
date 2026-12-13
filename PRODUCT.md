# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Persian-speaking shoppers comparing laptops and related computer products before purchasing. Their core job is to find the right device by category, brand, model, price, availability, and technical attributes, then complete authentication, cart, checkout, payment, and order tracking.

## Product Purpose

`select` is the customer-facing storefront for the existing commerce backend and administration panel. Success means customers can discover real backend products, understand their options, and purchase confidently without the frontend inventing catalog, inventory, pricing, delivery, or payment state.

## Positioning

The storefront emphasizes guided laptop selection and precise comparison rather than presenting a generic mixed marketplace.

## Operating Context

The interface is Persian and right-to-left. Customers use search, category navigation, brand/model and technical filters, product detail, wishlist, comparison, cart, mobile-number authentication, checkout, account, and order pages across desktop and mobile browsers.

## Capabilities and Constraints

- Existing backend and admin applications are immutable.
- The frontend uses Next.js App Router and server-rendered pages by default.
- Reusable components and clean boundaries are required.
- Store content, categories, products, prices, inventory, delivery, totals, payment, and profile information remain backend-authoritative.
- No hardcoded business data, fake products, invented reviews, or false success states.
- Offline and empty states must remain truthful and useful.

## Brand Commitments

- Store name: `select`, without a leading star.
- The supplied reference image guides translucent layering, editorial typography, and foreground glass composition. The storefront uses a graphite, ivory, and muted garnet palette, separate from the user's other project.
- Photography must clearly belong to a laptop store or credible laptop workspace.
- Abstract backgrounds and stone staging are explicitly excluded.

## Evidence on Hand

- Backend contract: `api/openapi.json` in the parent workspace supplied by the user.
- Existing Next.js storefront routes and API integration.
- Supplied visual reference: `F:/28nov/design/Modern interface design _ Elegant ui design, Ui design inspo, Website design (1).jpg`.
- Existing product and workspace photography under `public/media/`.
- No customer testimonials, performance benchmarks, or fallback catalog data may be fabricated.

## Product Principles

1. Make laptop selection legible before making the interface decorative.
2. Let backend truth control every commercial fact.
3. Keep discovery powerful but progressively disclosed.
4. Use photography and glass layering to create confidence without obscuring content.
5. Preserve complete keyboard, touch, RTL, responsive, and reduced-motion usability.
