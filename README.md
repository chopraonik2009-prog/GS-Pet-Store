# GS Pet Store

A responsive pet-store storefront built with Next.js App Router. The homepage
introduces the brand and links to dedicated Dogs, Kittens, Pet Food,
Accessories, and Contact pages. Supplied brand and pet imagery is stored in
`public/images`.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Browser agent tools

On browsers that support WebMCP, the site registers read-only tools for
searching the catalogue, listing categories, retrieving store information, and
searching FAQs after client hydration. Listed prices and pet availability must
still be confirmed with the store.

## Production checks

```bash
npm run lint
npm run build
```
