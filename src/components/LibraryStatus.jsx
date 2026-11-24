import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

export default function LibraryStatus({ loading, error, onRetry }) {
  return (
    <View style={styles.status}>
      {loading ? (
        <>
          <ActivityIndicator color="#29483E" />
          <Text style={styles.text}>Loading your library…</Text>
        </>
      ) : (
        <>
          <Text accessibilityRole="alert" style={styles.error}>{error}</Text>
          <Pressable accessibilityRole="button" onPress={onRetry}>
            <Text style={styles.text}>Try again</Text>
          </Pressable>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  status: { padding: 16, gap: 10, alignItems: "flex-start" },
  text: { color: "#29483E", fontWeight: "600" },
  error: { color: "#A03026" },
});
