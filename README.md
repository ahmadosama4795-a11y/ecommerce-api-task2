# E-commerce REST API — Task 2

Backend REST API for the E-commerce database created in Task 1, using Node.js, Express.js, PostgreSQL/Neon, and Postman.

## 1. Task 1 database used

This API is designed for the existing Task 1 schema:

- `users`
- `categories`
- `products`
- `orders`
- `items_order`
- `payments`

The API only manages the resources required by Task 2: users, categories, and products.

Task 1 sample data contains 8 users, 5 categories, 20 products, 10 orders, 23 order items, and 8 payments.

## 2. Requirements

- Node.js
- npm
- Postman
- A working Neon PostgreSQL database from Task 1

## 3. Installation

```bash
npm install
```

## 4. Environment variables

Create a `.env` file in the project root based on `.env.example`:

```env
PORT=3000
DATABASE_URL=your_private_neon_connection_string
```

Never commit `.env`, the real Neon connection string, database password, or credentials.

## 5. Run

Development mode:

```bash
npm run dev
```

Production-style start:

```bash
npm start
```

The server tests the Neon connection before listening on the configured port.

Expected terminal output:

```text
Database connected successfully
Server is running on port 3000
```

## 6. Basic checks

Open:

```text
GET http://localhost:3000
GET http://localhost:3000/api/health
```

Expected status: `200`.

## 7. API endpoints

See [`ENDPOINTS.md`](./ENDPOINTS.md) for the complete endpoint and status-code table.

### Products

- GET `/api/products`
- GET `/api/products/:id`
- POST `/api/products`
- PUT `/api/products/:id`
- PATCH `/api/products/:id/deactivate`
- DELETE `/api/products/:id`

### Categories

- GET `/api/categories`
- GET `/api/categories/:id`
- POST `/api/categories`
- PUT `/api/categories/:id`
- DELETE `/api/categories/:id`

### Users

- GET `/api/users`
- GET `/api/users/:id`
- POST `/api/users`
- PATCH `/api/users/:id/status`

## 8. Validation and error handling

The API validates required fields and identifiers before database operations. It rejects:

- blank required fields
- invalid IDs
- non-positive product prices
- negative stock quantities
- invalid user email format
- invalid user role/status values
- duplicate category names
- duplicate product SKUs
- duplicate user emails
- records that do not exist

Responses use consistent JSON with `success`, `message`, and when applicable `data`/`count`.

## 9. PostgreSQL safety

All queries that accept external input use parameterized SQL (`$1`, `$2`, ...). User input is never concatenated directly into SQL strings.

## 10. Postman

Import:

- `postman/Ecommerce-API.postman_collection.json`
- `postman/Ecommerce-API.postman_environment.json`

Select the environment and confirm `baseUrl` is `http://localhost:3000`.

The collection includes the mandatory success and failure tests from the training guide, including missing records, incomplete product data, negative price/stock, duplicate SKU, duplicate email, and unknown route.

## 11. Evidence

Run every collection request against your own running server and Neon database. Then capture screenshots showing the request method/URL, request body where applicable, actual status code, response body, and the matching expected result.

See `evidence/POSTMAN_EVIDENCE.md` for the required evidence checklist.

## 12. Security checklist

- `.env` is ignored by Git.
- `.env.example` contains placeholders only.
- No real Neon credentials are included in this repository.
- Do not put the real `DATABASE_URL` in screenshots, README, Postman collection, Postman environment export, or GitHub.

## 13. GitHub

Before pushing:

```bash
git status
```

Confirm `.env` and `node_modules` are not listed for commit.

Then:

```bash
git init
git add .
git commit -m "Complete Task 2 E-commerce REST API"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

Do not replace the placeholder with a real secret; only the repository URL is safe to share.
