import BookCover from "../components/BookCover";
import { Link, router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BookFilters from "../components/BookFilters";
import FriendSuggestion from "../components/FriendSuggestion";
import LibraryStatus from "../components/LibraryStatus";
import { useBooks } from "../context/BooksContext";
import type { sampleBooks } from "../data/sampleBooks";
import { friendSuggestion } from "../data/sampleFriends";

type SampleBook = (typeof sampleBooks)[number];

function BookCard({ book, onOpen }: { book: SampleBook; onOpen: (book: SampleBook) => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`Open ${book.title}`} onPress={() => onOpen(book)} style={styles.card}>
      <BookCover book={book} />
      <View style={styles.bookInfo}>
        <Text style={styles.bookTitle}>{book.title}</Text>
        <Text style={styles.author}>{book.author}</Text>
        <Text style={styles.badge}>{book.status} · {book.currentPage} / {book.totalPages} pages</Text>
        <View style={styles.track}>
          <View style={[styles.progress, { width: `${100 * book.currentPage / book.totalPages}%` }]} />
        </View>
      </View>
    </Pressable>
  );
}

export default function LibraryScreen() {
  const { logout } = useAuth();
  const { books, loading, loadError, reload } = useBooks();
  const { message } = useLocalSearchParams<{ message?: string }>();
  const [query, setQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");
  const search = query.trim().toLowerCase();
  const hasSuggestion = books.some((book) =>
    book.title.toLowerCase() === friendSuggestion.title.toLowerCase() &&
    book.author.toLowerCase() === friendSuggestion.author.toLowerCase()
  );
  const visibleBooks = books.filter((book) => {
    const matchesStatus = selectedFilter === "All" || book.status === selectedFilter;
    const matchesSearch = book.title.toLowerCase().includes(search) ||
      book.author.toLowerCase().includes(search);
    return matchesStatus && matchesSearch;
  });

  function openDetails(book: SampleBook) {
    router.push({ pathname: "/details", params: { bookId: book.id } });
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Text accessibilityRole="header" style={styles.heading}>My Library</Text>
          <Pressable accessibilityRole="button" onPress={logout}>
            <Text style={styles.back}>Log out</Text>
          </Pressable>
        </View>
        <View style={styles.sections}>
          <Link href="/friends" style={styles.back}>Friends &amp; activity</Link>
          <Link href="/challenges" style={styles.back}>Challenges</Link>
          <Link href="/profile" style={styles.back}>My profile</Link>
        </View>
        {loading || loadError ? (
          <LibraryStatus loading={loading} error={loadError} onRetry={reload} />
        ) : (
          <>
            {!hasSuggestion && <FriendSuggestion />}
            <View style={styles.header}>
              <Text style={styles.shelf}>My shelf · {books.length}</Text>
              <Link href="/book-form" style={styles.add}>Add book</Link>
            </View>
            {message ? <Text accessibilityRole="alert" style={styles.author}>{message}</Text> : null}
            <TextInput
              accessibilityLabel="Search books"
              placeholder="Search by title or author"
              placeholderTextColor="#657167"
              value={query}
              onChangeText={setQuery}
              style={styles.search}
            />
            <BookFilters onChange={setSelectedFilter} selected={selectedFilter} />
            {books.length === 0 && <Text style={styles.author}>Your library is empty. Add a book to get started.</Text>}
            {books.length > 0 && visibleBooks.length === 0 && (
              <Text style={styles.author}>No books match your search or filter.</Text>
            )}
            <View style={styles.list}>
              {visibleBooks.map((book) => <BookCard key={book.id} book={book} onOpen={openDetails} />)}
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const serif = Platform.select({ android: "serif", default: "Georgia" });

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F8F5EF" },
  content: { width: "100%", maxWidth: 620, alignSelf: "center", padding: 18, paddingBottom: 36, gap: 14 },
  back: { color: "#29483E", fontSize: 15, fontWeight: "600", alignSelf: "flex-start", paddingVertical: 10 },
  heading: { color: "#29483E", fontFamily: serif, fontSize: 34 },
  search: { color: "#252A26", backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#DDDCD1", borderRadius: 10, padding: 12, fontSize: 16 },
  list: { marginTop: 10, gap: 12 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" },
  sections: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", columnGap: 8, borderTopWidth: 1, borderColor: "#DDDCD1" },
  shelf: { color: "#29483E", fontFamily: serif, fontSize: 23 },
  add: { backgroundColor: "#29483E", color: "white", overflow: "hidden", fontWeight: "600", borderRadius: 12, paddingHorizontal: 18, paddingVertical: 12 },
  track: { height: 5, backgroundColor: "#E3E9DF", borderRadius: 4, overflow: "hidden" },
  progress: { height: 5, backgroundColor: "#A55338" },
  card: { flexDirection: "row", alignItems: "center", gap: 16, padding: 14, borderRadius: 16, backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#DDDCD1" },
  bookInfo: { flex: 1, gap: 6 },
  bookTitle: { color: "#252A26", fontFamily: serif, fontSize: 20 },
  author: { color: "#657167", fontSize: 15 },
  badge: { alignSelf: "flex-start", color: "#29483E", backgroundColor: "#E3E9DF", borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4, fontSize: 12 },
});
