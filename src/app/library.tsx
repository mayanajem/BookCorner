import { useAuth } from "./_layout";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const sampleBooks = [
  { title: "Atomic Habits", author: "James Clear", status: "Reading", color: "#806033" },
  { title: "The Alchemist", author: "Paulo Coelho", status: "Finished", color: "#A7543B" },
  { title: "The Silent Patient", author: "Alex Michaelides", status: "Want to read", color: "#506E67" },
  { title: "The Midnight Library", author: "Matt Haig", status: "Reading", color: "#48546C" },
  { title: "It Ends with Us", author: "Colleen Hoover", status: "Want to read", color: "#995E72" },
  { title: "The Psychology of Money", author: "Morgan Housel", status: "Finished", color: "#637951" },
];

type SampleBook = (typeof sampleBooks)[number];

function BookCard({ book }: { book: SampleBook }) {
  return (
    <View style={styles.card}>
      <View style={[styles.cover, { backgroundColor: book.color }]}>
        <Text style={styles.coverTitle}>{book.title}</Text>
      </View>
      <View style={styles.bookInfo}>
        <Text style={styles.bookTitle}>{book.title}</Text>
        <Text style={styles.author}>{book.author}</Text>
        <Text style={styles.badge}>{book.status}</Text>
      </View>
    </View>
  );
}

export default function LibraryScreen() {
  const { logout } = useAuth();
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable accessibilityRole="button" onPress={logout}><Text style={styles.back}>Log out</Text></Pressable>
        <Text accessibilityRole="header" style={styles.heading}>My Library</Text>
        <Text style={styles.author}>Browse six sample books and their reading statuses.</Text>
        <View style={styles.list}>
          {sampleBooks.map((book) => <BookCard key={book.title} book={book} />)}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const serif = Platform.select({ android: "serif", default: "Georgia" });

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F8F5EF" },
  content: { width: "100%", maxWidth: 620, alignSelf: "center", padding: 24, gap: 12 },
  back: { color: "#29483E", fontSize: 15, fontWeight: "600", alignSelf: "flex-start", paddingVertical: 10 },
  heading: { color: "#29483E", fontFamily: serif, fontSize: 38 },
  list: { marginTop: 10, gap: 12 },
  card: { flexDirection: "row", alignItems: "center", gap: 16, padding: 14, borderRadius: 16, backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#DDDCD1" },
  cover: { width: 70, minHeight: 92, borderRadius: 5, padding: 9, justifyContent: "center" },
  coverTitle: { color: "#FFFFFF", fontFamily: serif, fontSize: 13 },
  bookInfo: { flex: 1, gap: 6 },
  bookTitle: { color: "#252A26", fontFamily: serif, fontSize: 20 },
  author: { color: "#657167", fontSize: 15 },
  badge: { alignSelf: "flex-start", color: "#29483E", backgroundColor: "#E3E9DF", borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4, fontSize: 12 },
});
