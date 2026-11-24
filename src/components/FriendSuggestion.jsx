import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { friendSuggestion as suggestion } from "../data/sampleFriends";

export default function FriendSuggestion() {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Your friend {suggestion.friend} liked {suggestion.title}.</Text>
      <Text style={styles.body}>Suggested for your next read</Text>
      <Link
        href={{
          pathname: "/book-form",
          params: {
            suggestedTitle: suggestion.title,
            suggestedAuthor: suggestion.author,
            suggestedGenre: suggestion.genre,
            suggestedTotal: String(suggestion.totalPages),
          },
        }}
        style={styles.title}
      >
        Add suggestion
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#E3E9DF", borderRadius: 12, padding: 14, gap: 6 },
  title: { color: "#29483E", fontWeight: "700" },
  body: { color: "#435549" },
});
