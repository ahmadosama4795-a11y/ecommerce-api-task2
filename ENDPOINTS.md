# E-commerce API — Endpoints & Expected Status Codes

Base URL: `{{baseUrl}}`

## Products

| Method | Endpoint | Purpose | Expected status |
|---|---|---|---|
| GET | `/api/products` | List all products | 200 |
| GET | `/api/products/:id` | Get one product | 200 / 400 / 404 |
| POST | `/api/products` | Create product | 201 / 400 / 409 |
| PUT | `/api/products/:id` | Fully update product | 200 / 400 / 404 / 409 |
| PATCH | `/api/products/:id/deactivate` | Deactivate product | 200 / 400 / 404 |
| DELETE | `/api/products/:id` | Delete product when not referenced | 200 / 400 / 404 / 409 |

## Categories

| Method | Endpoint | Purpose | Expected status |
|---|---|---|---|
| GET | `/api/categories` | List all categories | 200 |
| GET | `/api/categories/:id` | Get one category | 200 / 400 / 404 |
| POST | `/api/categories` | Create category | 201 / 400 / 409 |
| PUT | `/api/categories/:id` | Fully update category | 200 / 400 / 404 / 409 |
| DELETE | `/api/categories/:id` | Delete category when not referenced | 200 / 400 / 404 / 409 |

## Users

| Method | Endpoint | Purpose | Expected status |
|---|---|---|---|
| GET | `/api/users` | List users | 200 |
| GET | `/api/users/:id` | Get one user | 200 / 400 / 404 |
| POST | `/api/users` | Create user | 201 / 400 / 409 |
| PATCH | `/api/users/:id/status` | Activate/deactivate user | 200 / 400 / 404 |

## Status codes

- `200` successful read/update/delete
- `201` record created
- `400` invalid or incomplete input
- `404` requested record or API route not found
- `409` duplicate value or database conflict
- `500` unexpected server-side error

All SQL statements that receive external values use PostgreSQL parameters such as `$1`, `$2`, etc.
