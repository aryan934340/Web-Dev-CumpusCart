# REST API reference
Base URL: `http://localhost:4000/api` for direct API testing; client uses same-origin `/api` through Vite proxy. Authentication cookie `campuscart_token` is set by login/register. Postman cookie jar handles it automatically. Mutating calls use JSON bodies. Response codes: 200/201 success, 400 invalid data, 401 unauthenticated, 403 unauthorized, 404 missing record, 409 conflict, 429 rate limited, 500 internal failure. Errors use `{ "error": "message" }`.

| Method | Endpoint | Role | Body / query |
|---|---|---|---|
| GET | /health | Public | — |
| POST | /auth/register | Public | name,email,password (customer only) |
| POST | /auth/login | Public | email,password |
| POST | /auth/logout | Public | — |
| GET | /auth/me | Signed in | — |
| PATCH | /auth/me | Signed in | name |
| PATCH | /auth/password | Signed in | current,password |
| GET | /categories | Public | — |
| GET | /products | Public | search,category,sort,min,max,inStock,page |
| GET | /products/:id | Public | — |
| GET | /customer/addresses | Customer | — |
| POST | /customer/addresses | Customer | name,line,city,state,pin |
| PATCH | /customer/addresses/:id | Customer | same address fields |
| DELETE | /customer/addresses/:id | Customer | — |
| GET | /customer/cart | Customer | — |
| PUT | /customer/cart/items | Customer | productId,variant,quantity (0 removes) |
| DELETE | /customer/cart/items/:id | Customer | variant query |
| GET | /customer/wishlist | Customer | — |
| PUT | /customer/wishlist/:id | Customer | — |
| DELETE | /customer/wishlist/:id | Customer | — |
| POST | /customer/checkout | Customer | addressId,payment: mock-success,checkoutKey |
| GET | /customer/orders | Customer | — |
| GET | /customer/orders/:id | Customer | — |
| GET | /admin/stats | Admin | — |
| GET | /admin/products | Admin | — |
| POST | /admin/products | Admin | name,description,price (paise),stock,categoryId,images,variants,status |
| PATCH | /admin/products/:id | Admin | same product fields |
| DELETE | /admin/products/:id | Admin | soft archive |
| POST | /admin/categories | Admin | name |
| PATCH | /admin/categories/:id | Admin | name |
| DELETE | /admin/categories/:id | Admin | only if unreferenced |
| GET | /admin/orders | Admin | — |
| PATCH | /admin/orders/:id | Admin | status |

## Three important APIs for viva
1. `POST /auth/login`: validate email, load passwordHash, compare bcrypt hash, issue signed expiring JWT, store it in HTTP-only cookie. Auth middleware verifies signature and tokenVersion, reads the user's actual database role.
2. `PUT /customer/cart/items`: check customer role and ownership, validate quantity, fetch active product, verify variant and available stock, persist cart in MongoDB. Client cannot set price.
3. `POST /customer/checkout`: check address ownership and mock payment confirmation, look for duplicate checkoutKey, reserve stock conditionally, construct server-priced snapshots, create order, clear cart. Restore reserved stock on handled errors. For production use replica-set transactions.
