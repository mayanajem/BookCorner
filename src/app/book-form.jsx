import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BookField from "../components/BookField";
import LibraryStatus from "../components/LibraryStatus";
import { useBooks } from "../context/BooksContext";
import { bookSchema, statuses } from "../schemas/bookSchema";

export default function BookFormScreen() {
  const { loading, loadError, reload } = useBooks();
  if (loading || loadError) {
    return (
      <SafeAreaView style={styles.screen}>
        <LibraryStatus loading={loading} error={loadError} onRetry={reload} />
      </SafeAreaView>
    );
  }
  return <BookForm />;
}

function BookForm() {
  const { bookId } = useLocalSearchParams();
  const { books, addBook, editBook } = useBooks();
  const book = books.find((item) => item.id === bookId);
  const [title, setTitle] = useState(book?.title ?? "");
  const [author, setAuthor] = useState(book?.author ?? "");
  const [genre, setGenre] = useState(book?.genre ?? "");
  const [status, setStatus] = useState(book?.status ?? "Want to read");
  const [total, setTotal] = useState(book ? String(book.totalPages) : "");
  const [current, setCurrent] = useState(book ? String(book.currentPage) : "0");
  const [rating, setRating] = useState(book?.rating ? String(book.rating) : "");
  const [notes, setNotes] = useState(book?.notes ?? "");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace("/library");
  }

  async function saveBook() {
    const result = bookSchema.safeParse({
      title, author, genre, status, notes,
      totalPages: total.trim() ? Number(total) : NaN,
      currentPage: current.trim() ? Number(current) : NaN,
      rating: rating.trim() ? Number(rating) : undefined,
    });
    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }
    setError("");
    setSaving(true);
    try {
      if (book) await editBook(book.id, result.data);
      else await addBook(result.data);
      router.dismissTo({ pathname: "/library", params: { message: book ? "Book updated." : "Book added." } });
    } catch {
      setError("Could not save the book. Try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Pressable accessibilityRole="button" onPress={goBack} disabled={saving}><Text style={styles.link}>Cancel</Text></Pressable>
        <Text accessibilityRole="header" style={styles.heading}>
          {book ? "Edit book" : bookId ? "Book not found" : "Add book"}
        </Text>
        {(!bookId || book) && (
          <>
            <BookField label="Book title" value={title} onChangeText={setTitle} />
            <BookField label="Author" value={author} onChangeText={setAuthor} />
            <BookField label="Genre" value={genre} onChangeText={setGenre} />
            <Text style={styles.link}>Reading status</Text>
            <View style={styles.options}>
              {statuses.map((option) => (
                <Pressable
                  key={option}
                  accessibilityRole="button"
                  accessibilityState={{ selected: status === option }}
                  onPress={() => setStatus(option)}
                  style={[styles.option, status === option && styles.selected]}
                >
                  <Text style={[styles.link, status === option && styles.lightText]}>{option}</Text>
                </Pressable>
              ))}
            </View>
            <BookField label="Total pages" value={total} onChangeText={setTotal} keyboardType="number-pad" />
            <BookField label="Current page" value={current} onChangeText={setCurrent} keyboardType="number-pad" />
            <BookField label="Rating (optional)" value={rating} onChangeText={setRating} keyboardType="number-pad" />
            <BookField label="Notes or favorite quote (optional)" value={notes} onChangeText={setNotes} multiline />
            {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
            <Pressable accessibilityRole="button" onPress={saveBook} disabled={saving} style={styles.save}>
              {saving ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.lightText}>Save book</Text>}
            </Pressable>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F8F5EF" },
  content: { width: "100%", maxWidth: 620, alignSelf: "center", padding: 24, gap: 14 },
  heading: { color: "#29483E", fontSize: 32, fontWeight: "600" },
  link: { color: "#29483E", fontWeight: "600", paddingVertical: 5 },
  options: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  option: { backgroundColor: "#E3E9DF", paddingHorizontal: 10, borderRadius: 8 },
  selected: { backgroundColor: "#29483E" },
  lightText: { color: "#FFFFFF", fontWeight: "700" },
  error: { color: "#A03026" },
  save: { backgroundColor: "#29483E", padding: 14, borderRadius: 10, alignItems: "center" },
});
