# Project memory

## Product intent & audience

- Mobile-style web app (Vite + React) for a watch-selling company; brand: "RougeTime".
- Targets the **Indian market**; all prices in ₹ with Indian digit grouping (lakhs format, e.g. ₹2,95,000).
- Flows: Home, Shop/Catalog, Product Detail, Bag, Checkout, Order Confirmation, customer accounts (sign-in, addresses, order history).
- Catalog in Supabase (`watches` table, 12 seeded watches); orders in an `orders` table.
- Guest checkout supported; signed-in users get prefilled details and a "Sign in" nudge on the bag.
- Presented in a phone frame on desktop, full-screen on real mobile.
- **Payments (in progress):** Razorpay Standard Checkout in TEST mode (cards, EMI, net banking, UPI) plus a manual NEFT/RTGS option where an admin marks payment received. No cash on delivery. Orders above ₹2,00,000 require PAN (format-validated, stored encrypted, displayed masked). Server-calculated amounts, server-side Razorpay order creation, server-side signature verification + verified webhook with idempotency, stock held atomically to prevent two buyers of the last watch, retry-without-duplicate-order on payment failure, success/failed/pending screens. Keys in server-only env vars; never collect/store card numbers, CVV, or UPI PIN. Test script and go-live checklist to follow after build.

## Brand personality & voice

- Modern, sleek, professional; premium retail feel without being cookie-cutter (per `.bolt/prompt`).
- Bold, confident tone fitting a fashion/luxury accessory brand.

## Visual design & UX direction

- Colors: red and white; bold red accents on white base.
- Home: auto-rotating featured-watch hero, shop-by-style shortcuts, trending watches, store perks, ratings strip.
- Catalog: style filters (chronograph, dress, diver, minimalist, smart), sorting by price or rating.
- Detail: swipeable photo gallery, ratings, full specs, quantity picker, "you may also like".
- Bottom tab bar + header; smooth CSS/theme animations.
- Checkout will add payment-method selection (Razorpay vs NEFT/RTGS with bank details), inline PAN input above ₹2,00,000 (masked after entry), and distinct success/failed/pending screens — all matching the existing red/white look.
- Product images: license-free stock photos as placeholders (AI image generation unavailable on current plan).
- Supabase client, cart context, auth provider, `@/` imports per `.bolt/prompt`.

## Decisions, constraints & rationale

- Currency: INR (₹, Indian lakhs grouping) across all surfaces.
- **Pricing band ₹1–3 lakh per user** (reaffirmed in the payments request). Catalog: entry ~₹99,000–1,45,000 (Titan Pulse smartwatch at ₹99,000, just under band), mid ₹1,60,000–2,45,000, flagships ₹2,75,000–2,99,000. Discount "was" prices kept consistent.
- Razorpay chosen over Stripe (user decision); amounts always computed server-side from the product DB — client-sent amounts ignored. Payment status flow: awaiting payment → paid/failed; NEFT orders stay "awaiting payment" until admin confirmation.
- Duplicate-webhook-safe processing; order marked "paid" only after server confirms full captured amount; failed payments retry on the same order; stock reservation expires if order abandoned.
- PAN stored encrypted; only masked form (e.g. `ABCDE****F`) ever re-displayed.
- Auth via custom hook (avoided broken dynamic import); Supabase-based with row-level scoping for addresses/orders. Credentials via Supabase auth (secure storage); no secrets in frontend code or Git; never store passwords/tokens/API keys in memory.
- Unique constraint on watch name for idempotent seeding; watches public read.
- No non-essential UI/icon packages beyond lucide-react (per `.bolt/prompt`).
- No email verification required — chosen for friction-free signup.

## Open questions & assumptions

- **Awaiting user:** Razorpay TEST mode API keys (Key ID + Key Secret) to be provided before the payments build starts; to be wired as server-only environment variables.
- Will the user replace placeholder stock photos with real product photography?
- Is Titan Pulse at ₹99,000 acceptable, or should it be ₹1,09,000 to fit the ₹1–3 lakh band exactly?
- India-only market assumed, but some copy still says "worldwide / 40+ countries" — India-only shipping copy and GST-inclusive pricing updates offered; awaiting decision.
- Single store; no admin panel/inventory dashboard yet — NEFT confirmation will need a minimal admin action; details TBD.
- Email verification remains off unless requested.