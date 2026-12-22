import BookPicker from "../components/BookPicker";
import { findPopularBook } from "../data/popularBooks";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Platform, ActivityIndicator, Pressable, ScrollView, StyleSheet, Switch, Text, View } from "react-native";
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
  const { bookId, suggestedTitle, suggestedAuthor, suggestedGenre, suggestedTotal } = useLocalSearchParams();
  const { books, addBook, editBook } = useBooks();
  const book = books.find((item) => item.id === bookId);
  const [title, setTitle] = useState(book?.title ?? firstValue(suggestedTitle));
  const [author, setAuthor] = useState(book?.author ?? firstValue(suggestedAuthor));
  const [genre, setGenre] = useState(book?.genre ?? firstValue(suggestedGenre));
  const [status, setStatus] = useState(book?.status ?? "Want to read");
  const [total, setTotal] = useState(book ? String(book.totalPages) : firstValue(suggestedTotal));
  const [current, setCurrent] = useState(book ? String(book.currentPage) : "0");
  const [rating, setRating] = useState(book?.rating ? String(book.rating) : "");
  const [notes, setNotes] = useState(book?.notes ?? "");
  const [favorite, setFavorite] = useState(book?.favorite ?? false);
  const [review, setReview] = useState(book?.review ?? "");
  const [quote, setQuote] = useState(book?.quote ?? "");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function selectBook(choice) {
    setTitle(choice.title);
    setAuthor(choice.author);
    setGenre(choice.genre);
    setTotal(String(choice.totalPages));
    setError("");
  }

  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace("/library");
  }

  async function saveBook() {
    const result = bookSchema.safeParse({
      title, author, genre, status, notes, favorite, review, quote,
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
    } catch (error) {
      setError(error.message);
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
            {!bookId && <BookPicker selected={findPopularBook(title, author)} onSelect={selectBook} />}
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
            <BookField label="Review (optional)" value={review} onChangeText={setReview} multiline />
            <BookField label="Favorite quote (optional)" value={quote} onChangeText={setQuote} multiline />
            <BookField label="Notes (optional)" value={notes} onChangeText={setNotes} multiline />
            <View style={styles.favorite}>
              <Text style={styles.link}>Mark as favorite</Text>
              <Switch accessibilityLabel="Mark as favorite" value={favorite} onValueChange={setFavorite} />
            </View>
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

function firstValue(value) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F8F5EF" },
  content: { width: "100%", maxWidth: 620, alignSelf: "center", padding: 18, paddingBottom: 40, gap: 14 },
  heading: { color: "#29483E", fontSize: 34, fontFamily: Platform.OS === "android" ? "serif" : "Georgia" },
  link: { color: "#29483E", fontWeight: "600", paddingVertical: 5 },
  options: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  favorite: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  option: { backgroundColor: "#E3E9DF", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
  selected: { backgroundColor: "#29483E" },
  lightText: { color: "#FFFFFF", fontWeight: "700" },
  error: { color: "#A03026" },
  save: { backgroundColor: "#29483E", padding: 14, borderRadius: 10, alignItems: "center" },
});
