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

## Quick demo

1. Tap **Sign in** with both fields empty to see the validation, then use the demo login.
2. Add a book, open its details, and edit the current page. Reopen the app and sign in again to check that the change was saved.
3. Search for a title, then try deleting your test book. Tap **Keep book** once to see how cancellation works.

## Project One limits

The login and friend activity use sample data. There’s no online account or cross-device syncing. You’ll sign in again when you restart the app.

## Screens

[Screen flow](screen-flow.png) · [App screenshots](screenshots.png)

The screenshots are from the Expo web preview at phone width. See [DEMO.md](DEMO.md) for the walkthrough. Run `npm test` to check validation and local storage.

## AI and design tools

I used AI to understand parts of the code, work through code suggestions, write the setup steps in the README, and make the screen-flow diagram. Before pushing to GitHub, I also used AI to plan which changes would go together in each feature commit. I used Figma to explore logo ideas, try different colors, and decide on the app’s overall look.
