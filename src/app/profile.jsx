import { useAuth } from "../context/AuthContext";
import { Link, useLocalSearchParams } from "expo-router";
import { Text } from "react-native";
import LibraryStatus from "../components/LibraryStatus";
import ReaderScreen from "../components/ReaderScreen";
import ReaderSection, { readerText } from "../components/ReaderSection";
import { useBooks } from "../context/BooksContext";
import { sampleFriends } from "../data/sampleFriends";

export default function ProfileScreen() {
  const { user } = useAuth();
  const { friendId } = useLocalSearchParams();
  const { books, loading, loadError, reload } = useBooks();
  const friend = sampleFriends.find((item) => item.id === friendId);
  const favorites = books.filter((book) => book.favorite);
  const quotes = books.filter((book) => book.quote);
  const highestRated = books.filter((book) => book.rating)
    .sort((first, second) => second.rating - first.rating)
    .slice(0, 3);
  const recentReviews = books.filter((book) => book.review)
    .sort((first, second) => (second.reviewedAt ?? "").localeCompare(first.reviewedAt ?? ""))
    .slice(0, 3);

  if (friendId) {
    if (!friend) return <ReaderScreen title="Friend not found" />;

    return (
      <ReaderScreen title={`${friend.name}’s profile`}>
        <ReaderSection title="Reading history">
          <Text style={readerText.body}>Currently reading: {friend.reading}</Text>
          <Text style={readerText.body}>Finished: {friend.read.join(", ")}</Text>
        </ReaderSection>
        <ReaderSection title="Favorites and highest-rated books">
          <Text style={readerText.body}>{friend.favorite} · {friend.rating} / 5</Text>
          <Text style={readerText.body}>Favorite quote: “{friend.quote}”</Text>
        </ReaderSection>
        <ReaderSection title="Recent review">
          <Text style={readerText.body}>{friend.favorite}: {friend.review}</Text>
        </ReaderSection>
      </ReaderScreen>
    );
  }

  return (
    <ReaderScreen title="My Profile">
      <Text style={readerText.body}>{user.name} · {user.email}</Text>
      {loading || loadError ? (
        <LibraryStatus loading={loading} error={loadError} onRetry={reload} />
      ) : (
        <>
          <ReaderSection title="Favorite books">
            {favorites.length ? favorites.map((book) => (
              <Text key={book.id} style={readerText.body}>{book.title}</Text>
            )) : <Text style={readerText.body}>Mark a book as favorite to see it here.</Text>}
          </ReaderSection>
          <ReaderSection title="Favorite quotes">
            {quotes.length ? quotes.map((book) => (
              <Text key={book.id} style={readerText.body}>“{book.quote}” · {book.title}</Text>
            )) : <Text style={readerText.body}>Save a favorite quote from a book.</Text>}
          </ReaderSection>
          <ReaderSection title="Highest-rated books">
            {highestRated.length ? highestRated.map((book) => (
              <Text key={book.id} style={readerText.body}>{book.title} · {book.rating} / 5</Text>
            )) : <Text style={readerText.body}>Rate a book to see it here.</Text>}
          </ReaderSection>
          <ReaderSection title="Recent reviews">
            {recentReviews.length ? recentReviews.map((book) => (
              <Text key={book.id} style={readerText.body}>{book.title}: {book.review}</Text>
            )) : <Text style={readerText.body}>Write a review to see it here.</Text>}
          </ReaderSection>
        </>
      )}
      <Link href="/friends" style={readerText.action}>See friends’ activity</Link>
    </ReaderScreen>
  );
}
