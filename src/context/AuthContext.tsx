import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

type Session = {
  user: { id: string; name: string; email: string };
  token: string;
};

type Auth = {
  user: Session["user"] | null;
  token: string;
  signIn: (session: Session) => void;
  logout: () => void;
};

const AuthContext = createContext<Auth | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);

  const logout = useCallback(() => setSession(null), []);

  return (
    <AuthContext.Provider value={{
      user: session?.user ?? null,
      token: session?.token ?? "",
      signIn: setSession,
      logout,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error("Missing AuthProvider");
  return auth;
}
