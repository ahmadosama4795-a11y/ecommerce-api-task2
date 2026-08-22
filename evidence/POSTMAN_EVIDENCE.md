# Postman Evidence Report — Task 2

> This file is a checklist/report template. The actual screenshots must be captured after running the API with the student's real Neon `.env` locally. Never include the real `DATABASE_URL` in screenshots.

For each test, the screenshot should show:
1. Test name
2. HTTP method and route
3. Request body/path parameters when applicable
4. Actual status code
5. Response body
6. Confirmation that actual status matches expected status

## Mandatory tests

| # | Test | Method / Route | Expected | Actual | Match | Screenshot |
|---|---|---|---:|---:|---|---|
| 1 | Get all products | GET `/api/products` | 200 | ___ | ___ | `01_get_products.png` |
| 2 | Get existing product | GET `/api/products/1` | 200 | ___ | ___ | `02_get_product.png` |
| 3 | Get non-existing product | GET `/api/products/999999` | 404 | ___ | ___ | `03_missing_product.png` |
| 4 | Create valid product | POST `/api/products` | 201 | ___ | ___ | `04_create_product.png` |
| 5 | Product without name | POST `/api/products` | 400 | ___ | ___ | `05_missing_name.png` |
| 6 | Product with negative price | POST `/api/products` | 400 | ___ | ___ | `06_negative_price.png` |
| 7 | Product with negative stock | POST `/api/products` | 400 | ___ | ___ | `07_negative_stock.png` |
| 8 | Duplicate SKU | POST `/api/products` | 409 | ___ | ___ | `08_duplicate_sku.png` |
| 9 | Update existing product | PUT `/api/products/1` | 200 | ___ | ___ | `09_update_product.png` |
| 10 | Update non-existing product | PUT `/api/products/999999` | 404 | ___ | ___ | `10_update_missing.png` |
| 11 | Deactivate product | PATCH `/api/products/1/deactivate` | 200 | ___ | ___ | `11_deactivate_product.png` |
| 12 | Create valid category | POST `/api/categories` | 201 | ___ | ___ | `12_create_category.png` |
| 13 | Create valid user | POST `/api/users` | 201 | ___ | ___ | `13_create_user.png` |
| 14 | Duplicate email | POST `/api/users` | 409 | ___ | ___ | `14_duplicate_email.png` |
| 15 | Incomplete JSON | POST `/api/products` | 400 | ___ | ___ | `15_incomplete_json.png` |
| 16 | Unknown API route | GET `/api/not-a-real-route` | 404 | ___ | ___ | `16_unknown_route.png` |

## Additional recommended checks

- GET `/api/categories` → 200
- GET `/api/categories/1` → 200
- PUT `/api/categories/1` → 200
- DELETE `/api/categories/:id` → use a newly created category with no products, if demonstrating delete
- GET `/api/users` → 200
- GET `/api/users/1` → 200
- PATCH `/api/users/1/status` → 200
- DELETE `/api/products/:id` → demonstrate only with a product not referenced by orders; otherwise the API correctly returns 409 and recommends deactivation

## Final proof

Take one separate screenshot of the terminal showing:

```text
Database connected successfully
Server is running on port 3000
```

Do not capture the `.env` file or any terminal output containing the connection string.
