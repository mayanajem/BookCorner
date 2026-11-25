# BookCorner

BookCorner is a reading tracker for students and anyone who enjoys reading. It keeps your books, reading progress, and reviews in one place. You can also see what sample friends are reading and get a book suggestion based on what they liked.

## Run it

Use Node.js 22 LTS (22.13 or later). Clone or download the repo, open its folder, and run:

```sh
npm ci
npx expo start --go
```

Press **w** to open it in a browser. On your phone, use an Expo Go version that supports SDK 58 and scan the QR code while on the same Wi-Fi network as your computer.

## Demo login

- Email: `reader@bookcorner.com`
- Password: `Read1234!`

You can also tap **Fill demo credentials** on the login screen.

## What you can do

- Search or filter your library, open a book, add or edit it, and confirm before deleting it.
- Track pages read and save your ratings, reviews, quotes, and favorites.
- Open sample friend profiles and see a recommendation in My Library.
- Join the weekly reading challenge and log the chapters you read.

Book and login forms use Zod validation. Your books and personal challenge progress are saved locally so they are still there when you reopen the app.

## Project One limits

The login and friend activity use sample data. There’s no online account or cross-device syncing. You’ll sign in again when you restart the app.

## Screens

[Screen flow](screen-flow.png) · [App screenshots](screenshots.png)

The screenshots are from the Expo web preview at phone width. See [DEMO.md](DEMO.md) for the walkthrough. Run `npm test` to check validation and local storage.

## AI use

I used ChatGPT and Codex to help plan and build parts of the app, test the main screens, and prepare the documentation. AI also helped organize the GitHub commits after the app had been built.
