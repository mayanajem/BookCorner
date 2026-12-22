import { useState } from "react";
import { Image, Text, View } from "react-native";
import { findPopularBook } from "../data/popularBooks";

export default function BookCover({ book, width = 70 }) {
  const [failed, setFailed] = useState("");
  const cover = findPopularBook(book.title, book.author)?.cover;
  const size = { width, height: Math.round(width * 1.5), borderRadius: 5 };

  if (cover && failed !== cover) {
    return (
      <Image
        resizeMode="contain"
        accessibilityLabel={book.title + " cover"}
        source={{ uri: "https://covers.openlibrary.org/b/" + cover + "-M.jpg?default=false" }}
        style={[size, { backgroundColor: "#E3E9DF" }]}
        onError={() => setFailed(cover)}
      />
    );
  }

  return (
    <View style={[size, { backgroundColor: book.color || "#506E67", padding: 8, justifyContent: "center" }]}>
      <Text numberOfLines={5} style={{ color: "white", fontWeight: "600", fontSize: 12 }}>{book.title}</Text>
    </View>
  );
}
