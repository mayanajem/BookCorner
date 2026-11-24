import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ReaderScreen({ title, children }) {
  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace("/library");
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable accessibilityRole="button" onPress={goBack}>
          <Text style={styles.back}>‹ Back</Text>
        </Pressable>
        <Text accessibilityRole="header" style={styles.heading}>{title}</Text>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F8F5EF" },
  content: { width: "100%", maxWidth: 620, alignSelf: "center", padding: 24, gap: 16 },
  heading: { color: "#29483E", fontSize: 32, fontWeight: "600" },
  back: { color: "#29483E", fontWeight: "700", paddingVertical: 6 },
});
