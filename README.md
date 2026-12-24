# NXT CHARGE website

Next.js site. Every page is prerendered. Product data comes from the NXT CHARGE product catalogue.

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # then: npm start

- **Contact details:** `lib/contact.ts` (WhatsApp, email, phone, address, social links). Empty values are hidden across the site.
- **Products and specs:** `lib/products.ts`
- **NXT Guide recommendations:** `lib/guide.ts`
- **Domain:** set `NEXT_PUBLIC_SITE_URL` in the host's settings once the domain is live.
- **Glass background:** `effects.glassBackground` in `lib/site.ts`
