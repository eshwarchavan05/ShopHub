# 🛒 ShopHub – Flipkart-style E-commerce

ShopHub is an e-commerce project inspired by Flipkart. The main piece is a Node.js / Express / MongoDB
REST API (`flipkart-clone-backend`), with a React + Vite frontend in progress (`flipkart-clone-frontend`).

---

## 🚀 Backend features

* 🔐 JWT auth (signup, login, password reset, email verification) with request validation
* 🛍️ Products – filtering (`price[lte]=…`), text search, sorting, field selection and pagination
* 🧑‍💼 Seller / admin product management (soft delete keeps old orders intact)
* 🛒 Cart with stock checks and computed totals
* 📦 Orders – prices calculated on the server, stock reserved atomically, cancel & restock
* ⭐ Reviews with automatic rating averages and a verified-purchase flag
* ❤️ Wishlist
* 📊 Admin – order list, status transitions, 30-day dashboard stats

---

## 🛠️ Tech Stack

* **API:** Node.js, Express, Mongoose
* **Security:** helmet, rate limiting, mongo-sanitize, express-validator
* **Tests:** Jest + Supertest
* **Frontend (WIP):** React, Vite, Tailwind CSS

---

## ⚙️ Running the backend

```bash
cd flipkart-clone-backend
npm install
cp .env.example .env      # set DATABASE_LOCAL and JWT_SECRET at minimum
npm run dev               # http://localhost:3000
npm test
```

---

## 📡 API overview (`/api/v1`)

| Area | Endpoints |
|---|---|
| Auth | `POST /auth/signup`, `POST /auth/login`, `GET /auth/logout`, `POST /auth/forgot-password` |
| Products | `GET /products`, `GET /products/:idOrSlug`, `POST /products`, `PATCH/DELETE /products/:id` |
| Cart | `GET/POST/PATCH/DELETE /cart`, `DELETE /cart/:productId` |
| Orders | `POST /orders`, `GET /orders/myorders`, `GET /orders/:id`, `PUT /orders/:id/pay`, `PATCH /orders/:id/cancel` |
| Reviews | `GET/POST /reviews/product/:productId`, `DELETE /reviews/:id` |
| Wishlist | `GET /users/me/wishlist`, `POST/DELETE /users/me/wishlist/:productId` |
| Admin | `GET /admin/stats`, `GET /admin/orders`, `PATCH /admin/orders/:id/status` |

---

## 👨‍💻 Author

**Eshwar Chavan** – [GitHub](https://github.com/eshwarchavan05)
