# Trying BookCorner

1. Open the welcome screen. Try an empty sign-in, then register and sign in. The form is in `src/app/login.tsx`. The server checks the fields again in `backend/validation.js`.
2. Show `backend/authRoutes.js` and `backend/requireLogin.js`. Registration saves a bcrypt hash. Login checks the password and returns a token. The middleware checks that token before opening the library.
3. Add a book and try a page higher than the total. Correct it and save. Open the details, edit the page, favorite the book and write a review. Check the library, filters and profile.
4. Open `src/context/AuthContext.tsx`, `api.js` and `BooksContext.jsx`. The context shares the session. The request sends the token and the library updates when the server replies.
5. Sign out and try another account. In `backend/bookRoutes.js`, point out how the book ID and reader ID are checked together. Show the one-to-many relationship in `backend/schema.prisma`.
6. Restart the API and reload Expo. Sign in again, search for the edited book, cancel a deletion and then confirm it. Sign back in to show the empty library.
