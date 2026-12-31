# RougeTime

A mobile-style luxury watch store built for the Indian market, with prices in ₹. Built with Bolt.

**Live demo:** https://watch-retail-mobile-8pnr.bolt.host

## Features
- Home screen with a rotating featured-watch carousel
- Catalog of 12 watches with style filters and sorting
- Product pages with photo gallery, specs and related watches
- Shopping bag with quantity controls
- Email and password accounts
- Saved addresses and order history for signed-in users

## Status
Work in progress. **Online payments are not integrated yet**: placing an order only saves it to the database. Product photos are stock placeholders.

## Tech stack
React, TypeScript, Vite, Tailwind CSS, Supabase (database and auth)

## Run locally
1. Clone the repo and run `npm install`
2. Set up a Supabase project and run the files in `supabase/migrations` in filename order
3. Create a `.env` file:
   ```
   VITE_SUPABASE_URL=
   VITE_SUPABASE_ANON_KEY=
   ```
4. Run `npm run dev`

## Roadmap
- Razorpay payments (test mode first) and NEFT/RTGS option
- Server-side order totals and payment verification
- Stock tracking
