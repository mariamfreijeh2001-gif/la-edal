# LA EDEL — Ordering Scenarios Study

*Every scenario a customer, the business or the system can run into on the storefront, with what the website does today (demonstration build) and what still needs a business decision. Scenarios marked **Built** work now; **Prepared** means the structure exists and needs configuration; **Proposed** means a recommendation.*

---

## 1. Finding the dress

| # | Scenario | Behaviour | Status |
| --- | --- | --- | --- |
| 1.1 | Customer arrives from Instagram on a product link in Arabic | Language taken from the URL, remembered in a cookie; layout flips to RTL; prices stay in Latin digits with ر.ق | Built |
| 1.2 | Customer lands on the root URL | Redirected to `/ar` or `/en` by saved preference, then browser language, then English | Built |
| 1.3 | Customer shops by occasion rather than category | "Dress for the Moment" tiles lead to curated results (evening, occasion, colour edits) | Built |
| 1.4 | Customer searches "bordeaux" or "فستان سهرة" | Live search panel after two characters, bilingual matching on names, colours, categories, descriptions; Enter opens full results | Built |
| 1.5 | Customer filters by size M and colour | Only dresses with that size in stock, in a colourway that has stock, are shown; result count updates; filters live in the URL so the page can be shared | Built |
| 1.6 | No dress matches the filters | Empty state with a link back to the full collection | Built |
| 1.7 | Customer wants coverage information (sleeves, neckline, lining) | Product details list silhouette and neckline; coverage attributes are defined in the catalogue plan for the real range | Proposed |

## 2. Choosing colour and size (the rule: size affects colour, colour affects size)

| # | Scenario | Behaviour | Status |
| --- | --- | --- | --- |
| 2.1 | Dress exists in several colours | Swatches on the product page, quick view and product cards; the gallery changes to that colour's photography | Built |
| 2.2 | Customer picks a colour first | Size buttons show that colour's stock: sizes with none are struck through and disabled; sizes with one or two units show a small Bordeaux dot | Built |
| 2.3 | Customer picks a size first, then a colour that does not have it | The colour swatch is shown struck through; choosing it clears the size with the message "This colour is not available in size M. Please choose another size." | Built |
| 2.4 | Customer picks a colour with no stock at all | Swatch struck through and marked sold out; Add to Bag is disabled for that colour | Built |
| 2.5 | Customer tries to add without choosing a size | Inline error "Please select a size." under the size row; nothing is added | Built |
| 2.6 | Customer changes quantity beyond stock | Quantity control stops at the variant's stock (maximum 10) | Built |
| 2.7 | Customer needs sizing help | Find Your Size link opens the size guide (measurement chart in cm, how to measure); customer care contact for between-sizes | Built |
| 2.8 | Dress is cut for a given height and needs hemming | Fit note per product and a tailoring partner | Proposed |

## 3. Bag

| # | Scenario | Behaviour | Status |
| --- | --- | --- | --- |
| 3.1 | Add from product page, quick view or Buy Now | Line stores product, colour, size, quantity, price and image; drawer opens with the item; Buy Now goes straight to checkout | Built |
| 3.2 | Same dress, same colour and size added twice | Quantities merge into one line, capped at stock | Built |
| 3.3 | Same dress in two colours or sizes | Separate lines with colour swatch and size | Built |
| 3.4 | Customer closes the browser and returns | Bag, wishlist and recently viewed persist in the browser (localStorage) | Built |
| 3.5 | Customer removes or changes quantity | Drawer and bag page both update; subtotal recalculates | Built |
| 3.6 | Customer wants delivery cost before checkout | Bag shows "calculated at checkout"; fees appear once a delivery method is chosen | Built |
| 3.7 | Customer signed in on another device | Server-side cart tables exist in the schema; syncing requires customer accounts | Prepared |

## 4. Checkout

| # | Scenario | Behaviour | Status |
| --- | --- | --- | --- |
| 4.1 | Guest checkout | No account needed; email and Qatar mobile number required | Built |
| 4.2 | Qatar address | Area, zone number, street, building, apartment/villa, delivery notes; phone validated as a Qatar mobile (3/5/6/7 + 7 digits, +974 optional) | Built |
| 4.3 | Invalid or missing field | Field-level messages in the customer's language; nothing is submitted | Built |
| 4.4 | Delivery method choice | Methods, fees, estimates and complimentary-delivery threshold come from Settings; the summary updates live | Built, values to confirm |
| 4.5 | Payment choice | Cash on delivery, card, digital wallet listed from Settings; while no provider is live every order is flagged *test* and no money moves | Prepared |
| 4.6 | Price tampering from the browser | Prices and totals are recomputed on the server from the catalogue; the client never sends a price | Built |
| 4.7 | Stock sold out between bag and checkout | Server checks each variant; the customer sees "Some items are no longer available in the selected size" and can adjust | Built |
| 4.8 | Two customers buy the last unit at the same moment | Demo mode: sequential; Supabase mode: atomic `reserve_stock()` per variant, the second order fails safely and any earlier reservations roll back | Built |
| 4.9 | Customer double-clicks Place Order | Button disabled while submitting | Built |
| 4.10 | Order placed | Order number `LE-XXXXXX`, bag cleared, confirmation page with timeline, items, address and totals; confirmation page is protected by a short-lived cookie so the link cannot be guessed | Built |
| 4.11 | Order confirmation email | Not yet connected to a mail provider | Proposed |
| 4.12 | Gift order | Gift note at checkout and a price-free delivery note | Proposed |
| 4.13 | Card payment fails or is abandoned | With a provider: order stays `unpaid`, stock released after a timeout; webhook updates `paid`/`failed` | Proposed (provider integration) |
| 4.14 | Cash on delivery limits | Maximum order value and confirmation call before dispatch | Proposed |

## 5. After the order

| # | Scenario | Behaviour | Status |
| --- | --- | --- | --- |
| 5.1 | Customer tracks an order | Order Tracking: order number + email shows a five-step timeline (received, confirmed, being prepared, on its way, delivered) | Built |
| 5.2 | Customer enters wrong email | Not found; nothing is revealed about the order | Built |
| 5.3 | Business confirms, prepares, ships, delivers | Admin → Orders: status updates with internal notes; timeline stamps every change | Built |
| 5.4 | Customer cancels before dispatch | Admin sets *cancelled*; stock returns to the catalogue automatically; payment status set to refunded when money was taken | Built |
| 5.5 | Customer wants a size exchange | Enquiry through Contact or WhatsApp; admin creates a new order and cancels the original line | Prepared (policy to publish) |
| 5.6 | Return after delivery | Returns template page; refund conditions to be approved | Prepared |
| 5.7 | Customer asks "where is my order" | Tracking page, contact form with order number field; enquiries appear in Admin → Enquiries | Built |

## 6. Account and loyalty

| # | Scenario | Behaviour | Status |
| --- | --- | --- | --- |
| 6.1 | Customer creates an account | Magic-link sign-in appears once Supabase is configured; until then the page explains guest shopping and tracking | Prepared |
| 6.2 | Returning customer | Customers appear in Admin → Customers from their orders, with history and totals | Built |
| 6.3 | Newsletter sign-up twice with the same email | Treated as already subscribed; no duplicate | Built |

## 7. Inventory and catalogue (business side)

| # | Scenario | Behaviour | Status |
| --- | --- | --- | --- |
| 7.1 | Add a new dress with three colours | Admin → Products: bilingual fields, per-colour images and per-size stock, SEO | Built |
| 7.2 | A colour or size runs out | Shown struck through on the storefront immediately; dashboard lists variants with two units or fewer | Built |
| 7.3 | Archive a dress | Disappears from the storefront; existing orders keep their line details | Built |
| 7.4 | Change a price | Future orders use the new price; placed orders keep the price paid | Built |
| 7.5 | Change delivery fees or enable express delivery | Settings; takes effect on the next checkout | Built |

## 8. Edge cases and failures

| # | Scenario | Behaviour | Status |
| --- | --- | --- | --- |
| 8.1 | JavaScript disabled | Pages render server-side; bag and checkout need JavaScript | Built |
| 8.2 | Slow mobile connection | Images optimised per breakpoint, hero preloaded, no animation library on the critical path | Built |
| 8.3 | Reduced-motion preference | All reveals, marquee, 3D hero and ring are disabled | Built |
| 8.4 | Keyboard-only or screen reader | Accessible names on controls, radio groups for colour and size, focus styles, skip link; Lighthouse accessibility 100 | Built |
| 8.5 | Bot submits the contact form | Honeypot field silently discards it | Built |
| 8.6 | Admin link shared by accident | Every admin route and action checks the signed session cookie | Built |
| 8.7 | Search engines index test prices | Indexing blocked until `NEXT_PUBLIC_ALLOW_INDEXING=true` | Built |

## 9. Decisions needed before launch

1. Delivery zones, fees, cut-off times, Ramadan windows and the Eid schedule.
2. Payment provider and cash-on-delivery rules.
3. Exchange and return policy, refund method, timeframe.
4. Gift note and price-free delivery note.
5. Transactional email provider and templates (order received, shipped, delivered).
6. WhatsApp number and customer-care hours.
