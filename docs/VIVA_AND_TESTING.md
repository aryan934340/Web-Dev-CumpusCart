# Rubric and verification

## Handbook alignment (Project 3, 10 marks)
| Criterion | Marks | Implementation |
|---|---:|---|
| Authentication and authorization | 1.5 | auth routes, bcrypt/JWT, customer/admin middleware |
| Catalogue / search / details | 2 | category, filtering, sorting, gallery, variants, stock |
| Cart / checkout / payment / orders | 3 | persisted cart, address, mock payment, server totals and order history |
| Admin inventory / orders / DB and API | 2 | dashboard, category CRUD, product CRUD/archive, fulfilment, MongoDB |
| Responsive UI / validation / demo | 1.5 | responsive design, forms, errors, toast and demo guide |
| Total | 10 | rubric coverage, not a guaranteed grade |

## Manual smoke-test checklist (execute locally; not represented as passed)
- Register customer with valid email; verify duplicate email returns 409, short password returns 400.
- Login as customer; GET `/admin/stats` returns 403. Sign out; GET `/customer/cart` returns 401.
- Login admin; create category/product, edit it, archive unused product. Delete a referenced category: expect 409.
- Customer filters catalogue, opens detail, adds valid variant; negative quantity and invalid variant rejected; out-of-stock item rejected.
- Refresh browser and reopen cart, wishlist, addresses; verify persistence. Delete wishlist item/address after confirmation.
- Checkout with no address or without mock payment: reject. Select address, place order; stock decreases and order appears. Retry same checkout key: same order, no duplicate charge or order.
- Admin confirms/ships/delivers; invalid status transition rejected. Customer tracks history. Cancel another placed order and check stock restoration.
- Register second customer; request first customer's order/address by ID; expect rejection/not found.
- Resize browser to 375px and desktop; check navigation, forms, cards, table scroll, keyboard focus and error states.
- Run `npm test` and `npm run build`. Review browser console and server logs.

## Viva questions
**Why MongoDB?** Flexible document structure and embedded cart/order data with ObjectId references; Mongoose adds schema validation.
**Why hash passwords?** Hashing is one-way; bcrypt salts and slows guesses. Passwords are not stored in plaintext.
**Authentication vs authorization?** Authentication identifies a user; authorization decides what the authenticated user may do. Server routes enforce both.
**What is JWT?** Signed token containing subject/version/expiry. The middleware validates it before granting access. The cookie is HTTP-only to reduce token theft via scripts.
**Why integer paise?** Avoid rounding errors when calculating prices and quantities; format in rupees only at the UI.
**Why snapshots?** Historic orders preserve purchased price and shipping address even after product/profile edits.
**How is overselling reduced?** Conditional MongoDB stock updates only reserve units if available. The local demo compensates on ordinary failures; production needs atomic transactions.
**What is REST?** Resource-oriented endpoints using standard HTTP methods and status codes. See API.md.
**Why soft delete products?** Retain references for order history while hiding archived products from the public store.
**How is payment handled?** Explicit simulation, no real funds, no card fields. Admin can cancel and mark mock refund.

## Student contribution log (fill with actual work)
Student name/roll number: __________________
Actual changes, tests and commits performed: __________________
AI or external assistance disclosure: __________________
GitHub URL: __________________
Deployment URL or local run evidence: __________________
