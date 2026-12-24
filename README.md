# NXT CHARGE website

Next.js site. Every page is prerendered. Product data comes from the NXT CHARGE product catalogue.

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # then: npm start

- **Contact details:** `lib/contact.ts` (WhatsApp, email, phone, address, social links). Empty values are hidden across the site.
- **Products and specs:** `lib/products.ts`
- **Domain and Google verification:** `lib/site.ts`. The sitemap, canonical links and previews all use that address.
- **Search titles and descriptions:** at the top of each file in `app/`. Sharing images are in `public/og`.
