# Database design and planning

## Actors and user stories
Customer: discover relevant items, save favourites, manage a cart, checkout and track orders. Admin: manage the catalogue and stock, review orders and advance fulfilment. Public visitor: view home, catalogue, and product details.

## Navigation / wireframe
```
Public header → Home / Shop / Product / Sign in / Register
Customer header → Dashboard / Profile & addresses / Wishlist / Cart → Checkout → Order detail
Admin sidebar → Dashboard / Products (create/edit/archive) / Categories / Orders / Profile
```
Desktop home: top announcement + navigation; split dark green headline and illustrated hero; benefits; category tiles; four-column product grid. Mobile: stacked hero, two-column product cards, collapsible navigation. Admin: sidebar plus metric tiles, responsive tables and forms.

## ER diagram (Mermaid)
```mermaid
erDiagram
 USER ||--o{ ADDRESS : owns
 USER ||--o| CART : owns
 USER ||--o| WISHLIST : owns
 USER ||--o{ ORDER : places
 CATEGORY ||--o{ PRODUCT : groups
 CART }o--o{ PRODUCT : references
 WISHLIST }o--o{ PRODUCT : saves
 ORDER }o--o{ PRODUCT : snapshots
```

## Model overview
| Collection | Key fields / constraints |
|---|---|
| User | name, unique email, bcrypt passwordHash, role, tokenVersion |
| Address | userId, name, line, city, state, 6-digit pin |
| Category | unique name and slug |
| Product | name, description, integer price in paise, images, categoryId, stock, variants, status |
| Cart | unique userId, embedded items with productId, quantity, variant |
| Wishlist | unique userId, productIds array |
| Order | userId, immutable address/items snapshots, total, paymentStatus, orderStatus, history, unique compound userId + checkoutKey |

Relations are MongoDB ObjectId references except embedded order snapshots which retain historic price and address values. Schema validation and unique indexes enforce data integrity. Archiving a product retains historical references. Server calculates prices, never trusts client totals.

## Order state machine
Placed → Confirmed → Shipped → Delivered. Placed or Confirmed may transition to Cancelled, which restores stock and sets Mock refunded. Terminal states cannot change.
