# select — Graphite

## Direction

The home header floats within an editorial laptop photograph. A broad glass statement and two overlapping shopping cards take their proportions from the supplied image references. The second section pairs a separate laptop photograph with a dark editorial panel. Catalog and transaction pages use the same materials without repeating the home composition.

Graphite gives navigation and data surfaces contrast. Warm ivory is the page ground; muted garnet identifies primary actions. Product images and real backend information carry the interface. Photography stays within the laptop and workspace context.

The identity is `select` without a leading star. The monogram sits in a round garnet mark. The fallback hero photograph lives at `public/media/select-graphite-hero.webp`; active admin slides replace it when available. The editorial scene lives at `public/media/select-graphite-detail.webp`.

## Core system

- Display and body type: the locally hosted Vazirmatn family, with weight and scale creating hierarchy.
- Ground: warm ivory `#efede8` with no decorative abstract texture.
- Glass: graphite navigation, ivory translucent surfaces on the working pages.
- Ink: `#22221f`; body copy `#625f55`.
- Action: muted garnet `#aa4a40` with ivory text on filled controls; focus uses a deeper red ring on light surfaces.
- Content radius: 20–30px for cards and controls, 38px for the home image frame.
- Depth: one quiet graphite shadow system. Product content keeps high image priority.
- Glass always provides enough local contrast for text and controls over the real image beneath it.

The current system is implemented in `app/atelier.css`, loaded after the preceding storefront styles.

## Layout rules

- Desktop content uses one centered 1480px container with 64px minimum side space.
- Page headings are editorial and asymmetric; body copy remains within a readable measure.
- Product grids prioritize image area, then model, name, price, and action.
- The home header and hero are one composition; inner pages use the same header as their opening shell.
- Product detail uses a large product stage and a sticky buying column on wide screens.
- Catalog filters are a real server-query form. Brand, category, price, availability, sort, and backend facets remain URL-addressable.
- Mobile layouts restructure: the header uses one compact brand and action row, search sits below it, category rails scroll horizontally, and catalog filters open in a full-height drawer. Buying panels stack, and every important target is at least 44px.

## States and interaction

- The hero photograph, navigation, glass statement, and shopping cards enter in a short sequence. The second editorial section reveals on scroll where supported.
- Hover motion is quiet and localized to the thing being acted on. Buttons respond to hover and press; product images zoom within their frame.
- Focus surrounds each entire control, including the header search, in a red ring with suitable contrast for its surface.
- Primary actions are about 48–50px high; secondary actions and touch targets remain at least 44px. The home navigation and search are compact enough to leave the laptop photograph and shopping message in charge.
- Reduced motion disables entrances and transitions.
- Reduced transparency replaces glass surfaces with opaque paper.
- Loading, error, unavailable, empty, and backend-offline states use the same material system.
- No placeholder catalog items, invented reviews, fake payment success, or fallback business data may be added.

## Architecture boundary

Pages remain Next.js App Router Server Components by default. Client Components are limited to search suggestions and transactional controls. Store content, inventory, totals, filters, profile information, and payment state remain backend authoritative. The backend and admin applications are not modified by this visual system.
