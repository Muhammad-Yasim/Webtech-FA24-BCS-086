# Breakout server (Assignment 4)

REST API and database for the Breakout shop, built with **Node.js + Express** and **MongoDB** (through **Mongoose**). The same server also serves the frontend from `../client`, so the whole site runs at one address.

## Database it expects

- **MongoDB** running on `mongodb://127.0.0.1:27017` ([MongoDB Community Server](https://www.mongodb.com/try/download/community); on Windows it installs as a service on that port).
- Database `breakout` with three collections: `products`, `users`, `orders`.
- A MongoDB Atlas connection string also works: put it in `MONGO_URI` in `.env`.

## How to run

```
cd server
npm install
copy .env.example .env      (Mac/Linux: cp .env.example .env) then set JWT_SECRET to a long random string
npm run seed                puts the 11 products into MongoDB (needed once)
npm start                   prints: Server is running at http://localhost:3000
```

Then open **http://localhost:3000**.

## API

Every response is JSON: `{"data":...}` on success, `{"error":"..."}` on failure.

| Method | Route | Login needed | Success | Errors |
|---|---|---|---|---|
| GET | /api/products | No | 200 all products | |
| GET | /api/products/:id | No | 200 one product | 404 no such product |
| POST | /api/auth/register | No | 201 token + user | 400 missing or invalid data, 409 email already used |
| POST | /api/auth/login | No | 200 token + user | 400 missing data, 401 wrong email or password |
| POST | /api/orders | Yes | 201 the saved order | 400 empty bag or missing details, 401 not logged in |
| GET | /api/orders | Yes | 200 the user's own orders | 401 not logged in |

Routes that need a login must send the header `Authorization: Bearer <token>`, using the token returned by register or login.

## How it works

- Passwords are hashed with **bcrypt**; only the hash is saved.
- Login returns a **JWT** holding the user's id, valid for 1 day. The `verifyToken` middleware checks it on the order routes.
- Order totals are calculated on the server from database prices, never from prices sent by the browser.
- Custom middleware: `logger` prints every API request with its status code, `verifyToken` protects the order routes. A 404 handler and an error handler are registered last.

## Folders

```
server/
  index.js        Express app: middleware, routes, 404, error handler, connects to MongoDB
  seed.js         loads the products into MongoDB
  models/         Mongoose schemas: product, user, order
  routes/         products, auth, orders (express.Router)
  middleware/     logger, verifyToken
  .env.example    copy to .env
```
