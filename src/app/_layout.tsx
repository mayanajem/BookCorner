import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { createContext, useContext, useState } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";

export const unstable_settings = { initialRouteName: "library" };

type AuthActions = {
  signIn: () => void;
  logout: () => void;
};

const AuthContext = createContext<AuthActions | null>(null);

export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error("The login routes need the root layout.");
  return auth;
}

export default function RootLayout() {
  const [signedIn, setSignedIn] = useState(false);

  function signIn() {
    setSignedIn(true);
  }

  function logout() {
    setSignedIn(false);
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <AuthContext.Provider value={{ signIn, logout }}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Protected guard={!signedIn}>
            <Stack.Screen name="index" />
            <Stack.Screen name="login" />
          </Stack.Protected>
          <Stack.Protected guard={signedIn}>
            <Stack.Screen name="library" />
            <Stack.Screen name="details" />
          </Stack.Protected>
        </Stack>
      </AuthContext.Provider>
    </SafeAreaProvider>
  );
}
