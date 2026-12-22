import { Link } from "expo-router";
import { useState } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { z } from "zod";
import { useAuth } from "../context/AuthContext";

import { request } from "../context/api";

const loginSchema = z.object({
  email: z.string().trim().min(1, "Enter your email address.").email("Enter a valid email address."),
  password: z.string().min(8, "Use at least 8 characters."),
});

const registerSchema = loginSchema.extend({
  name: z.string().trim().min(1, "Enter your name.").max(80),
});

export default function LoginScreen() {
  const [register, setRegister] = useState(false);
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleLogin() {
    if (busy) return;
    setMessage("");
    setError("");
    const schema = register ? registerSchema : loginSchema;
    const result = schema.safeParse({ name, email, password });
    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }

    setBusy(true);
    try {
      if (register) {
        await request("/auth/register", "POST", result.data);
        setPassword("");
        setRegister(false);
        setMessage("Account created. Sign in with your new password.");
      } else {
        const session = await request("/auth/login", "POST", result.data);
        signIn(session);
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : "Please try again.");
    } finally {
      setBusy(false);
    }
  }

  function switchForm() {
    setRegister(!register);
    setMessage("");
    setPassword("");
    setError("");
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Link href="/" style={styles.link}>‹ Back to welcome</Link>
        <Text accessibilityRole="header" style={styles.heading}>{register ? "Create account" : "Welcome back"}</Text>
        <Text style={styles.body}>{register ? "Use at least 8 characters for your password." : "Sign in to open your library."}</Text>
        {message ? <Text accessibilityRole="alert" style={styles.link}>{message}</Text> : null}
        {register && (
          <>
            <Text style={styles.label}>Name</Text>
            <TextInput accessibilityLabel="Name" style={styles.input} value={name} onChangeText={setName} />
          </>
        )}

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
          autoComplete={register ? "new-password" : "current-password"}
          onChangeText={setPassword}
          onSubmitEditing={handleLogin}
          secureTextEntry
          style={styles.input}
          value={password}
        />

        {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
        <Pressable accessibilityRole="button" disabled={busy} onPress={handleLogin} style={styles.button}>
          <Text style={styles.buttonText}>{busy ? "Please wait..." : register ? "Create account" : "Sign in"}</Text>
        </Pressable>

        <Pressable accessibilityRole="button" disabled={busy} onPress={switchForm}>
          <Text style={styles.link}>{register ? "Already have an account? Sign in" : "New here? Create an account"}</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F8F5EF" },
  content: { width: "100%", maxWidth: 620, alignSelf: "center", padding: 24, gap: 12 },
  heading: { color: "#29483E", fontSize: 36, fontFamily: Platform.OS === "android" ? "serif" : "Georgia" },
  body: { color: "#657167", fontSize: 15, lineHeight: 21 },
  label: { color: "#252A26", fontSize: 15, fontWeight: "600", marginTop: 6 },
  input: { color: "#252A26", fontSize: 16, backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#DDDCD1", borderRadius: 10, padding: 12 },
  error: { color: "#A03026", fontSize: 15 },
  link: { color: "#29483E", fontWeight: "600", paddingVertical: 8, alignSelf: "flex-start" },
  button: { backgroundColor: "#29483E", borderRadius: 12, alignItems: "center", padding: 16 },
  buttonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
});
