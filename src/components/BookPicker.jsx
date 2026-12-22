import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { normalize, popularBooks } from "../data/popularBooks";
import BookCover from "./BookCover";

export default function BookPicker({ selected, onSelect }) {
  const [query, setQuery] = useState("");
  const matches = popularBooks.filter(book =>
    normalize(book.title + book.author).includes(normalize(query))
  );

  return (
    <View style={styles.section}>
      <Text style={styles.heading}>Popular books</Text>
      <TextInput
        accessibilityLabel="Search popular books"
        placeholder="Find a title or author"
        placeholderTextColor="#657167"
        style={styles.search}
        value={query}
        onChangeText={setQuery}
        returnKeyType="search"
      />
      <ScrollView horizontal keyboardShouldPersistTaps="handled" contentContainerStyle={styles.row}>
        {matches.map(book => (
          <Pressable
            key={book.cover}
            accessibilityRole="button"
            accessibilityLabel={"Select " + book.title}
            accessibilityState={{ selected: selected === book }}
            onPress={() => onSelect(book)}
            style={[styles.item, selected === book && styles.selected]}
          >
            <BookCover book={book} width={88} />
            <Text numberOfLines={2} style={styles.title}>{book.title}</Text>
            <Text numberOfLines={2} style={styles.author}>{book.author}</Text>
          </Pressable>
        ))}
      </ScrollView>
      <Text style={styles.hint}>
        {!matches.length ? "No matches. Enter your book below." : selected
          ? selected.title + " selected. Check the page count for your edition."
          : "Tap a cover to fill in the form, or enter your own book below."}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: 10 },
  heading: { fontSize: 18, fontWeight: "600", color: "#29483E" },
  search: { borderWidth: 1, borderColor: "#DDDCD1", backgroundColor: "white", padding: 12, borderRadius: 10, fontSize: 16, color: "#252A26" },
  row: { gap: 8 },
  item: { width: 104, padding: 8, gap: 5, borderRadius: 9 },
  selected: { backgroundColor: "#DCE8DD" },
  title: { fontSize: 13, fontWeight: "600", color: "#252A26" },
  author: { fontSize: 12, color: "#52625A" },
  hint: { color: "#52625A", fontSize: 14, lineHeight: 20 },
});
