import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { AuthProvider, useAuth } from "../context/AuthContext";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { BooksProvider } from "../context/BooksContext";

export const unstable_settings = { initialRouteName: "library" };

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <AuthProvider>
        <Routes />
      </AuthProvider>
    </SafeAreaProvider>
  );
}

function Routes() {
  const { user } = useAuth();
  const signedIn = !!user;

  return (
    <BooksProvider key={user?.id}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Protected guard={!signedIn}>
          <Stack.Screen name="index" />
          <Stack.Screen name="login" />
        </Stack.Protected>
        <Stack.Protected guard={signedIn}>
          <Stack.Screen name="library" />
          <Stack.Screen name="details" />
          <Stack.Screen name="book-form" />
          <Stack.Screen name="profile" />
          <Stack.Screen name="friends" />
          <Stack.Screen name="challenges" />
        </Stack.Protected>
      </Stack>
    </BooksProvider>
  );
}
