# BookCorner

BookCorner is a reading tracker for students and casual readers.

Run the app from this folder:

    npm ci
    npx expo start --go

Press w for the browser preview. Use Node.js 22.13 or later from the Node 22 LTS line.

From the welcome screen, open the login page and tap **Fill demo credentials**.
After signing in, search the sample library by title or author, filter by reading
status, and tap a book to see its details. Use **Back to library** to return to
your results or **Log out** to return to the welcome screen.

## Demo

1. Submit the empty login form, then sign in with **Fill demo credentials**.
2. Search for a book, select a status filter, and open a result.
3. Add a book and edit its progress, rating, review, favorite quote, and favorite status. Check those highlights in **My profile**, then try deleting a book. Choose **Keep book** once to demonstrate canceling deletion.
4. Add another book, restart Expo, and sign in again to check that the book was saved.
5. Check the friend recommendation in the library and open a friend’s profile from **Friends & activity**.
6. Open **Challenges**, join the weekly five-chapter challenge, and log a chapter to compare with sample friends.

Login, friend activity, and the friends’ challenge progress use demo data. Book changes and your own challenge progress are stored locally with AsyncStorage.

Run the validation and storage checks with `npm test`.
