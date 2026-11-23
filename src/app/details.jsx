import { router, useLocalSearchParams } from "expo-router";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { sampleBooks } from "../data/sampleBooks";

export default function BookDetails() {
  const { bookId } = useLocalSearchParams();
  const book = sampleBooks.find((item) => item.id === bookId);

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
        <Pressable accessibilityRole="button" onPress={goBack} style={styles.back}>
          <Text style={styles.backText}>‹ Back to library</Text>
        </Pressable>
        {book ? (
          <View style={styles.details}>
            <Text accessibilityRole="header" style={styles.heading}>{book.title}</Text>
            <Text style={styles.text}>By {book.author}</Text>
            <Text style={styles.text}>Genre: {book.genre}</Text>
            <Text style={styles.text}>Status: {book.status}</Text>
            <Text style={styles.text}>{book.currentPage} of {book.totalPages} pages read</Text>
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
  heading: { color: "#29483E", fontSize: 32, fontFamily: Platform.select({ android: "serif", default: "Georgia" }) },
  text: { color: "#657167", fontSize: 16 },
});
