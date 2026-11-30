import { createContext, useContext, useEffect, useState } from "react";
import { User, Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

interface AuthContextType {
  user: User | null; session: Session | null; loading: boolean;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: any }>;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  resetPassword: (email: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);
const getRedirectBase = () => import.meta.env.PROD ? "https://techhubnaija.vercel.app" : window.location.origin;

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession); setUser(nextSession?.user ?? null); setLoading(false);
    });
    supabase.auth.getSession().then(({ data: { session: currentSession } }) => {
      setSession(currentSession); setUser(currentSession?.user ?? null); setLoading(false);
    });
    return () => subscription.unsubscribe();
  }, []);
  const signUp = async (email: string, password: string, fullName: string) => {
    const { error } = await supabase.auth.signUp({ email, password, options: {
      emailRedirectTo: getRedirectBase() + "/", data: { full_name: fullName }
    }});
    if (error) toast({ title: error.code === "weak_password" ? "Choose a stronger password" : "Sign Up Failed", description: error.message, variant: "destructive" });
    else toast({ title: "Check your email", description: "Confirm your email to activate your TechHub Naija account." });
    return { error };
  };
  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) toast({ title: "Sign In Failed", description: error.message, variant: "destructive" });
    else toast({ title: "Welcome back!", description: "You have successfully signed in." });
    return { error };
  };
  const resetPassword = async (email: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: getRedirectBase() + "/reset-password" });
    if (error) toast({ title: "Reset email failed", description: error.message, variant: "destructive" });
    else toast({ title: "Check your email", description: "We sent you a password reset link." });
    return { error };
  };
  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) toast({ title: "Sign Out Failed", description: error.message, variant: "destructive" });
    else toast({ title: "Signed out", description: "You have been signed out successfully." });
  };
  return <AuthContext.Provider value={{ user, session, loading, signUp, signIn, resetPassword, signOut }}>{children}</AuthContext.Provider>;
};
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};