import { StyleSheet, Text, View } from "react-native";

export default function ReaderSection({ title, children }) {
  return (
    <View style={styles.card}>
      <Text accessibilityRole="header" style={styles.title}>{title}</Text>
      {children}
    </View>
  );
}

export const readerText = StyleSheet.create({
  body: { color: "#526056", fontSize: 16, lineHeight: 22 },
  action: { color: "#29483E", fontWeight: "700", paddingVertical: 6 },
  error: { color: "#A03026" },
});

const styles = StyleSheet.create({
  card: { backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#DDDCD1", borderRadius: 14, padding: 16, gap: 10 },
  title: { color: "#29483E", fontSize: 20, fontWeight: "700" },
});
