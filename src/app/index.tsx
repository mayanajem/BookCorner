import { Link, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import type { PropsWithChildren } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

const colors = {
  paper: "#F8F5EF",
  ink: "#252A26",
  forest: "#29483E",
  muted: "#657167",
  sage: "#E3E9DF",
  line: "#DDDCD1",
  white: "#FFFFFF",
  clay: "#A55338",
  error: "#A03026",
};
const serif = Platform.select({
  ios: "Georgia",
  android: "serif",
  default: "Georgia",
});
const ui = StyleSheet.create({
  title: {
    fontFamily: serif,
    fontSize: 36,
    lineHeight: 44,
    color: colors.forest,
  },
  subtitle: { fontSize: 16, lineHeight: 25, color: colors.muted },
  eyebrow: {
    fontSize: 12,
    letterSpacing: 2,
    fontWeight: "700",
    color: colors.clay,
  },
});

const previewBooks = [
  { title: "Atomic Habits", author: "James Clear", color: "#C9A56E" },
  { title: "The Alchemist", author: "Paulo Coelho", color: "#A7543B" },
];

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();
  return (
    <AppScreen>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar style="dark" />
      <View style={{ paddingTop: insets.top + 12 }}>
        <Brand />
      </View>
      <View
        style={{
          backgroundColor: colors.sage,
          borderRadius: 120,
          alignItems: "center",
          justifyContent: "center",
          minHeight: 300,
          marginVertical: 8,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <View style={{ transform: [{ rotate: "-12deg" }], marginRight: -38 }}>
            <BookCover book={previewBooks[1]} />
          </View>
          <View style={{ transform: [{ rotate: "8deg" }] }}>
            <BookCover book={previewBooks[0]} large />
          </View>
        </View>
      </View>
      <Text style={ui.eyebrow}>A SMALL SPACE FOR BIG STORIES</Text>
      <Text style={[ui.title, { fontSize: 43, lineHeight: 49 }]}>
        Your next chapter{"\n"}starts here.
      </Text>
      <Text style={ui.subtitle}>
        Gather the books you love. Remember where you left off. Make a little
        more room for reading.
      </Text>
      <Link href="/library" style={styles.libraryLink}>Browse sample library</Link>
      <Text style={[ui.subtitle, { textAlign: "center", fontSize: 13 }]}>
        Your books, your pace, your personal reading journal.
      </Text>
    </AppScreen>
  );
}


function AppScreen({ children }: PropsWithChildren) {
  return (
    <SafeAreaView style={styles.safe} edges={["left", "right", "bottom"]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.content}
        >
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}



function Brand() {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
      <View style={styles.brandIcon}>
        <Text style={{ color: "#F8F5EF", fontFamily: serif, fontSize: 24 }}>
          n.
        </Text>
      </View>
      <Text style={{ fontFamily: serif, color: colors.forest, fontSize: 25 }}>
        NextPage
      </Text>
    </View>
  );
}



function BookCover({
  book,
  large = false,
}: {
  book: (typeof previewBooks)[number];
  large?: boolean;
}) {
  return (
    <View
      accessibilityLabel={`Cover design for ${book.title}`}
      style={[
        styles.cover,
        { backgroundColor: book.color },
        large && styles.largeCover,
      ]}
    >
      <View style={styles.spine} />
      <Text style={[styles.coverKicker, large && { fontSize: 11 }]}>
        NEXTPAGE EDITION
      </Text>
      <Text
        numberOfLines={4}
        style={[styles.coverTitle, large && { fontSize: 27, lineHeight: 31 }]}
      >
        {book.title}
      </Text>
      <View style={styles.coverRule} />
      <Text
        numberOfLines={2}
        style={[styles.coverAuthor, large && { fontSize: 13 }]}
      >
        {book.author}
      </Text>
    </View>
  );
}


const styles = StyleSheet.create({
  libraryLink: { color: "#FFFFFF", backgroundColor: "#29483E", borderRadius: 12, textAlign: "center", padding: 16, fontSize: 16, fontWeight: "700" },
  safe: { flex: 1, backgroundColor: colors.paper },
  content: {
    flexGrow: 1,
    width: "100%",
    maxWidth: 620,
    alignSelf: "center",
    padding: 24,
    paddingBottom: 36,
    gap: 24,
  },
  brandIcon: {
    height: 42,
    width: 42,
    borderRadius: 12,
    backgroundColor: colors.forest,
    justifyContent: "center",
    alignItems: "center",
  },
  cover: {
    width: 88,
    height: 130,
    borderRadius: 4,
    padding: 12,
    paddingLeft: 15,
    justifyContent: "space-between",
    overflow: "hidden",
    elevation: 3,
    boxShadow: "3px 5px 9px #252A2620",
  },
  largeCover: { width: 174, height: 246, padding: 24, paddingLeft: 28 },
  spine: {
    position: "absolute",
    left: 5,
    top: 0,
    bottom: 0,
    width: 2,
    backgroundColor: "#FFFFFF33",
  },
  coverKicker: { fontSize: 6, letterSpacing: 1, color: "#FFFFFFDD" },
  coverTitle: {
    fontFamily: serif,
    fontSize: 15,
    color: "#FFFFFF",
    lineHeight: 18,
  },
  coverRule: { height: 1, width: "40%", backgroundColor: "#FFFFFFAA" },
  coverAuthor: { fontSize: 8, color: "#FFFFFFEE" },
});

