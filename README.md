# CampusCart — Everyday. Elevated.

Full-stack web development capstone, domain 03 (E-Commerce Platform). A responsive premium campus essentials store with separate customer and admin interfaces. The project is a local educational demo, not a real merchant.

## Quick start (Windows / VS Code)

Install Node.js 20+ (prefer Node 22 LTS) and MongoDB Community Server, or obtain a MongoDB Atlas connection string. Ensure the MongoDB service is running for the local option. Extract this ZIP, then open the **CampusCart** directory in VS Code. Open a PowerShell terminal in that directory.

```powershell
npm run setup
Copy-Item server/.env.example server/.env
node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"
```

Open `server/.env`, replace `JWT_SECRET` with the printed random string. Keep `MONGODB_URI=mongodb://127.0.0.1:27017/campuscart` for local MongoDB, or replace with your own Atlas connection URI (with database name `campuscart`). Never commit `.env`. Keep `PORT=4000`, `NODE_ENV=development` for localhost. For Atlas, configure database user and appropriate network access first.

```powershell
npm run seed
npm run dev
```

Open **http://localhost:5173**. API health: http://localhost:4000/api/health. Stop with Ctrl+C. If PowerShell blocks `npm.ps1`, use `npm.cmd` in the same commands. No external image service is needed for the seed catalogue.

## Demo accounts (local test use only)

| Role | Email | Password |
|---|---|---|
| Customer | customer@campuscart.test | CampusDemo@123 |
| Admin | admin@campuscart.test | CampusDemo@123 |

The seed script is non-destructive and does not reset existing users or stock. Use a fresh dedicated demo database for a clean walkthrough. Do not seed these known passwords on a public deployment. No real card data is requested or stored.

## Features

- Public home, catalogue, category/search/filter/sort/pagination, product detail and gallery, variants and stock.
- Customer registration, login, logout, dashboard, profile/password, saved address CRUD.
- Persistent cart, quantity validation, wishlist, checkout, simulated payment, order confirmation and tracking.
- Admin dashboard, sales/order counts, low stock, categories and product CRUD (product deletion is a soft archive to preserve order history), fulfilment updates and cancellation with inventory restoration.
- JWT in HTTP-only SameSite cookies, bcrypt password hashing, server-side role and ownership checks, rate-limited authentication, centralized errors, environment variables, integer-paise totals and database-side stock checks.
- Responsive React UI with local original SVG product illustrations, notifications, loading states, empty states and confirmation prompts.

## Demonstration (5 minutes)

1. Sign in as admin; add a category and a product with stock, then edit the stock. Archive an unused product if demonstrating deletion.
2. Sign out, register a customer (or sign in with demo customer). Browse catalogue, search/filter, select variant, add to wishlist and cart. Change quantity and refresh the page to demonstrate persistence.
3. Open checkout; select or create an address. Confirm clearly labelled mock payment. Place the order, note its reference, view items and order status.
4. Sign in as admin, open Orders, confirm then ship and deliver the order. View the dashboard and reduced stock.
5. Sign back in as customer, open My orders and show tracking history. Attempt `/admin` as customer to demonstrate restriction. For backend authorization, use Postman as described in docs.

## Structure

```
client/          React/Vite, responsive CSS, routes and reusable UI components
server/          Express, Mongoose models, auth middleware, feature routes
server/config/   database connection
server/utils/    validation, money arithmetic, state transitions
server/test/     Node unit tests
client/public/   original SVG illustrations
docs/            schema, API reference, Postman collection, rubric, viva/test guide
```

## Run checks / production build

```powershell
npm test
npm run build
npm start
```

The last two commands serve the built frontend and API together at http://localhost:4000. Stop the development server before using this mode. For an HTTPS deployment set `NODE_ENV=production`, use a strong random JWT secret, private MongoDB credentials, and configure the host with build command `npm run setup && npm run build`, start command `npm start`. Use one origin for UI and API. Set your host's PORT; the Vite development proxy assumes local port 4000. Local run satisfies the handbook's permitted alternative to live deployment. No public deployment or GitHub remote has been created.

## Verification and limitations

Backend source syntax and four dependency-free utility tests were checked in the authoring environment. npm registry DNS was unavailable there and no MongoDB service was installed, so dependency installation, Vite build, API integration and browser tests could not be executed. Run the provided smoke-test checklist after installing dependencies. Checkout uses conditional stock reservations and compensating writes on handled failures; it is suitable for a local demonstration, not crash-safe multi-document transactional production commerce. For production, use replica-set transactions and a proper payment provider; protect real customer data and configure HTTPS. Password recovery is not implemented (optional where applicable in the handbook). No external card processing, optional reviews, seller role or tax calculation is implemented. Shipping is free in the demo. Demo data is synthetic.

## Academic integrity / references

Study the source and run the demonstration yourself before submission. Disclose AI assistance according to your university's policy and document your actual contribution. Original SVG art and CSS were created for this demo; no third-party photos are included. Libraries: [React](https://react.dev), [Vite](https://vite.dev), [React Router](https://reactrouter.com), [Express](https://expressjs.com), [Mongoose](https://mongoosejs.com), [MongoDB](https://www.mongodb.com/docs/), bcryptjs, jsonwebtoken, Helmet, express-rate-limit, cookie-parser, dotenv, and [Lucide](https://lucide.dev). Package versions are declared in package.json; installation requires internet access.

## GitHub submission

The ZIP is a source project, not a published GitHub repository. A local Git history is included if present. Run `git status`, review the source, make your own meaningful commits, create an empty GitHub repository, then run `git remote add origin <YOUR-REPO-URL>` and `git push -u origin main`. If you extracted without `.git`, initialize with `git init -b main`, add and commit first. Never publish `.env`, node_modules or credentials for a real database.
