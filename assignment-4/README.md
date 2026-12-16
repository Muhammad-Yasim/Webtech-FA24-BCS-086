Name: Breakout
URL: https://www.breakout.com.pk/

Same reference site as Assignment 2

![Homepage](client/images/screenshot-homepage.png)

## Assignment 4

- `client/` is the frontend. Products now come from the API instead of products.json, and there are new login, register and account pages. Placing an order needs a login.
- `server/` is the backend: a Node.js + Express REST API with MongoDB (Mongoose), bcrypt password hashing and JWT login. How to run it and what database it expects: [server/README.md](server/README.md).

Quick start (MongoDB must be running):

```
cd server
npm install
copy .env.example .env
npm run seed
npm start
```

Then open http://localhost:3000
