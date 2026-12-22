# BookCorner

BookCorner is a reading tracker for students and anyone who enjoys reading. I wanted one place to keep my books, remember where I stopped and save quotes and reviews.

The Expo app is in the main folder. The Express API and Prisma schema are in [backend](backend). Each reader has a separate library in PostgreSQL.

## 1. Start the API

Install Node.js 22.13 or newer and PostgreSQL. Create an empty database called `bookcorner` in pgAdmin. From the project folder, run these commands in PowerShell.

```powershell
cd backend
npm ci
Copy-Item .env.example .env
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Open `backend/.env`. Put your PostgreSQL username, password, host, port and database name in `DATABASE_URL`. Paste the random value from the last command into `JWT_SECRET`. Keep both values in the backend only.

```sh
npx prisma db push
npx prisma generate
npm start
```

Leave this terminal open. Visit http://localhost:3000 to check that the API is running. After the first setup, just start PostgreSQL and run `npm start` in the backend folder.

## 2. Open the app

Open a second terminal in the main folder. Run `npm ci`. Copy the main folder's `.env.example` to `.env` and set `EXPO_PUBLIC_API_URL` for your device. Leave off the final slash.

| Where you open Expo | API address |
| --- | --- |
| Web on the same computer or iOS simulator | `http://localhost:3000` |
| Android Studio emulator | `http://10.0.2.2:3000` |
| Physical phone | Use the computer's Wi-Fi IPv4 address, for example `http://192.168.1.20:3000` |

For a phone, put both devices on the same Wi-Fi. On Windows, run `ipconfig` to find the address. Try opening the API address in the phone browser first.

Run `npx expo start --go`. Press **w** for web or scan the QR code with Expo Go for SDK 58. Restart Expo after changing the address.

## Try it out

1. Choose **Open my library** and **New here? Create an account**. Enter a name, a test email and a password with at least eight characters. Sign in with the same email and password.
2. In **Add book**, search the 18 popular titles by name or author. Tap a cover to fill the form or enter your own book. Check the page count for your edition. Change the current page, give it a rating and save a review. Search by title or author and check your profile.
3. Restart the API and app. Sign back in and check the page number. Try a second account to see its own empty library.
4. Go back to the first account. Try **Keep book** before confirming the delete. Sign in again to check the book is gone.

Run `npm test` inside `backend` to check login, validation, book changes and permissions with temporary accounts. The main folder's tests cover the original book form and Project One storage helper.

## What I tested and what is still local

I tested this version on Windows using Expo web in Chrome at phone width, Node.js 22 and PostgreSQL 17. I haven't tested this version on a physical phone. The app needs the API to open and save books. Closing the app clears the session, so sign in again when you reopen it.

Covers come from [Open Library](https://openlibrary.org/dev/docs/api/covers). If a cover is unavailable, the book title appears instead. No book text is included.

Friend profiles, activity and suggestions use sample data. The weekly challenge saves chapters on the device separately for each reader. Books from the old demo library aren't imported.

## Project files

[API endpoints and examples](backend/README.md) · [Screen flow](screen-flow.png) · [Database diagram](database.png) · [Screenshots](screenshots.png) · [Demo](DEMO.md)
