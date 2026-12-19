# BookCorner API

Each reader has a separate library in PostgreSQL. I kept the same book fields as the Expo form so a reader can save their page, rating, notes, favorite quote and review together.

The Expo app still uses the Project One demo login and local library. For now, you can try the API on its own. The demo account doesn't exist in the database.

## Run it locally

I tested the API on Windows with Node.js 22 and PostgreSQL 17. Start PostgreSQL and create an empty database called `bookcorner` in pgAdmin. From the project folder, run these commands in PowerShell.

```powershell
cd backend
npm ci
Copy-Item .env.example .env
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the random value from the last command into `JWT_SECRET` in `.env`. Set `DATABASE_URL` to your PostgreSQL connection string. Replace the username, password, port and database name with your own values. Keep this file private. Only do this setup once.

```sh
npx prisma db push
npx prisma generate
npm start
```

The first command creates the tables from `schema.prisma`. The second generates the Prisma Client used by the routes. The API runs at `http://localhost:3000` unless you change `PORT`.

## Try a book

1. In Postman, send a JSON request to `POST /api/auth/register` with `name`, `email` and `password`. Use a test email and a new password with at least 8 characters.
2. Send just the email and password to `POST /api/auth/login`. Copy the returned token into Postman's Bearer Token field for book requests. The token lasts one day.
3. Send this JSON to `POST /api/books`.

```json
{
  "title": "The Alchemist",
  "author": "Paulo Coelho",
  "genre": "Fiction",
  "status": "Reading",
  "totalPages": 208,
  "currentPage": 20
}
```

4. Copy the book's ID into `/api/books/:id`. Send the same form with a different page using PUT. Restart the server and check the book with GET. Delete it and check that your library is empty again.

## Routes

| Method | Path | Needs a token | What it does |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | No | Create an account |
| POST | `/api/auth/login` | No | Get the reader and a token |
| GET | `/api/books` | Yes | List my books |
| GET | `/api/books/:id` | Yes | Open one book |
| POST | `/api/books` | Yes | Add a book |
| PUT | `/api/books/:id` | Yes | Replace the book form |
| DELETE | `/api/books/:id` | Yes | Remove a book |

Protected requests use `Authorization: Bearer <token>`. The API gets the reader's ID from the token. A missing book and a book belonging to another reader both return 404.

For PUT, include the optional fields you want to keep. Omitted fields reset to their defaults. The server sets the ID, owner and dates. The three reading statuses are `Want to read`, `Reading` and `Finished`.

## Tests

Run `npm test` inside `backend` after setting up a local test database. The tests start their own server, create temporary readers and remove them afterwards. They check login, duplicate emails, invalid pages and ratings, book changes and what happens when a second reader tries the same book ID.

## AI use

I used AI to help write the Express routes and Prisma schema, test the API with two accounts and put these setup steps together.
