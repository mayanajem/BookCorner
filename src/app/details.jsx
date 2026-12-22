import BookCover from "../components/BookCover";
import { Link, router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import LibraryStatus from "../components/LibraryStatus";
import { useBooks } from "../context/BooksContext";

export default function BookDetails() {
  const { bookId } = useLocalSearchParams();
  const { books, deleteBook, loading, loadError, reload } = useBooks();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const book = books.find((item) => item.id === bookId);

  async function removeBook() {
    setDeleting(true);
    setError("");
    try {
      await deleteBook(book.id);
      router.dismissTo({ pathname: "/library", params: { message: "Book deleted." } });
    } catch (error) {
      setError(error.message);
    } finally {
      setDeleting(false);
    }
  }

  function goBack() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/library");
    }
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable accessibilityRole="button" onPress={goBack} disabled={deleting} style={styles.back}>
          <Text style={styles.backText}>‹ Back to library</Text>
        </Pressable>
        {loading || loadError ? (
          <LibraryStatus loading={loading} error={loadError} onRetry={reload} />
        ) : book ? (
          <View style={styles.details}>
            <View style={styles.cover}><BookCover book={book} width={122} /></View>
            <Text accessibilityRole="header" style={styles.heading}>{book.title}</Text>
            <Text style={styles.author}>By {book.author}</Text>
            <Text style={styles.meta}>{book.genre}  ·  {book.status}</Text>
            <Text style={styles.text}>{book.currentPage} of {book.totalPages} pages read</Text>
            {book.rating ? <Text style={styles.text}>Rating: {book.rating} / 5</Text> : null}
            {book.favorite ? <Text style={styles.text}>Favorite book</Text> : null}
            {book.review ? <Text style={styles.text}>Review: {book.review}</Text> : null}
            {book.quote ? <Text style={styles.text}>Favorite quote: “{book.quote}”</Text> : null}
            {book.notes ? <Text style={styles.text}>{book.notes}</Text> : null}
            <Link href={{ pathname: "/book-form", params: { bookId: book.id } }} style={styles.edit}>Edit book</Link>
            {confirmDelete ? (
              <View style={styles.confirm}>
                <Text style={styles.text}>Delete this book from your library?</Text>
                <Pressable accessibilityRole="button" onPress={() => { setConfirmDelete(false); setError(""); }} disabled={deleting}><Text style={styles.backText}>Keep book</Text></Pressable>
                <Pressable accessibilityRole="button" onPress={removeBook} disabled={deleting}>
                  {deleting ? <ActivityIndicator color="#A03026" /> : <Text style={styles.danger}>Confirm delete</Text>}
                </Pressable>
                {error ? <Text accessibilityRole="alert" style={styles.danger}>{error}</Text> : null}
              </View>
            ) : (
              <Pressable accessibilityRole="button" onPress={() => setConfirmDelete(true)}><Text style={styles.danger}>Delete book</Text></Pressable>
            )}
          </View>
        ) : (
          <Text accessibilityRole="header" style={styles.heading}>Book not found</Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F8F5EF" },
  content: { width: "100%", maxWidth: 620, alignSelf: "center", padding: 24, gap: 16 },
  back: { alignSelf: "flex-start", paddingVertical: 10 },
  backText: { color: "#29483E", fontWeight: "600", fontSize: 15 },
  details: { backgroundColor: "#FFFFFF", borderColor: "#DDDCD1", borderWidth: 1, borderRadius: 16, padding: 20, gap: 12 },
  cover: { alignItems: "center" },
  author: { textAlign: "center", color: "#657167", fontSize: 16 },
  meta: { textAlign: "center", backgroundColor: "#E3E9DF", color: "#29483E", padding: 9, borderRadius: 8 },
  edit: { backgroundColor: "#29483E", color: "white", textAlign: "center", padding: 14, fontWeight: "600", borderRadius: 12, overflow: "hidden" },
  heading: { textAlign: "center", color: "#29483E", fontSize: 32, fontFamily: Platform.select({ android: "serif", default: "Georgia" }) },
  text: { color: "#435549", fontSize: 16, lineHeight: 23 },
  confirm: { gap: 10 },
  danger: { textAlign: "center", paddingVertical: 10, color: "#A03026", fontWeight: "600" },
});
