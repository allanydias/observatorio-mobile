import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { loadToken, saveToken, clearToken } from "./session";
import { login } from "./api";

type Ctx = {
  token: string | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthCtx = createContext<Ctx>(null as any);
export const useAuth = () => useContext(AuthCtx);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadToken().then(setToken).finally(() => setLoading(false));
  }, []);

  const signIn = async (email: string, password: string) => {
    const t = await login(email, password);
    await saveToken(t);
    setToken(t);
  };
  const signOut = async () => {
    await clearToken();
    setToken(null);
  };

  return <AuthCtx.Provider value={{ token, loading, signIn, signOut }}>{children}</AuthCtx.Provider>;
}
