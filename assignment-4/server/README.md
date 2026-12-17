## Database it expects

It expects MongoDB running on your computer on the default port:

```
mongodb://127.0.0.1:27017/breakout
```

## How to run it

You need Node.js and MongoDB Community Server installed, and MongoDB should be running (on Windows it runs as a service after installing).

1. Open a terminal in the `server` folder and install the packages:
   ```
   npm install
   ```
2. Make the `.env` file by copying the example. Then open `.env` and change `JWT_SECRET` to any long random text.

3. Add the products to the database. This is only needed the first time:
   ```
   npm run seed
   ```
4. Start the server:
   ```
   npm start
   ```
   It should print `Connected to MongoDB` and `Server is running at http://localhost:3000`.

5. Open http://localhost:3000 in the browser.

If it says "Could not connect to MongoDB", it means MongoDB is not running.