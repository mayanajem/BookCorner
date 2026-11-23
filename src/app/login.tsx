import { Link } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { z } from "zod";
import { useAuth } from "./_layout";

const demoEmail = "reader@bookcorner.com";
const demoPassword = "Read1234!";

const loginSchema = z.object({
  email: z.string().trim().min(1, "Enter your email address.").email("Enter a valid email address."),
  password: z.string().min(1, "Enter your password."),
});

export default function LoginScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleLogin() {
    const result = loginSchema.safeParse({ email, password });
    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }
    if (result.data.email !== demoEmail || result.data.password !== demoPassword) {
      setError("Email or password is incorrect. Try the demo credentials below.");
      return;
    }
    signIn();
  }

  function fillDemoCredentials() {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setError("");
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Link href="/" style={styles.link}>‹ Back to welcome</Link>
        <Text accessibilityRole="header" style={styles.heading}>Welcome back</Text>
        <Text style={styles.body}>Sign in to open your library.</Text>

        <Text style={styles.label}>Email address</Text>
        <TextInput
          accessibilityLabel="Email address"
          autoCapitalize="none"
          autoComplete="email"
          autoCorrect={false}
          keyboardType="email-address"
          onChangeText={setEmail}
          style={styles.input}
          value={email}
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          accessibilityLabel="Password"
          autoCapitalize="none"
          autoComplete="current-password"
          onChangeText={setPassword}
          onSubmitEditing={handleLogin}
          secureTextEntry
          style={styles.input}
          value={password}
        />

        {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
        <Pressable accessibilityRole="button" onPress={handleLogin} style={styles.button}>
          <Text style={styles.buttonText}>Sign in</Text>
        </Pressable>

        <Text selectable style={styles.body}>Demo login: {demoEmail} / {demoPassword}</Text>
        <Pressable accessibilityRole="button" onPress={fillDemoCredentials}>
          <Text style={styles.link}>Fill demo credentials</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F8F5EF" },
  content: { width: "100%", maxWidth: 620, alignSelf: "center", padding: 24, gap: 12 },
  heading: { color: "#29483E", fontSize: 36, fontWeight: "600" },
  body: { color: "#657167", fontSize: 15, lineHeight: 21 },
  label: { color: "#252A26", fontSize: 15, fontWeight: "600", marginTop: 6 },
  input: { color: "#252A26", fontSize: 16, backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#DDDCD1", borderRadius: 10, padding: 12 },
  error: { color: "#A03026", fontSize: 15 },
  link: { color: "#29483E", fontWeight: "600", paddingVertical: 8, alignSelf: "flex-start" },
  button: { backgroundColor: "#29483E", borderRadius: 12, alignItems: "center", padding: 16 },
  buttonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
});
