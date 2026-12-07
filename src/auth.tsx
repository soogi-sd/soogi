import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "./supabase";

type A = {
  user: User | null; ready: boolean; isAdmin: boolean; registered: boolean; adminChecking: boolean; name: string; recovering: boolean;
  resetPassword: (email: string) => Promise<string | null>;
  updatePassword: (pass: string) => Promise<string | null>;
  signUp: (email: string, pass: string, name: string) => Promise<string | null>;
  signIn: (email: string, pass: string) => Promise<string | null>;
  signOut: () => Promise<void>;
};
const Ctx = createContext<A>(null as unknown as A);
export const useAuth = () => useContext(Ctx);

const msg = (m: string) =>
  /invalid login/i.test(m) ? "البريد أو كلمة السر غير صحيحة." :
  /already registered|already been registered/i.test(m) ? "هذا البريد مسجّل من قبل. جرّب الدخول." :
  /password/i.test(m) ? "كلمة السر ضعيفة (6 أحرف على الأقل)." :
  /email not confirmed/i.test(m) ? "فعّل بريدك أولاً من الرسالة اللي وصلتك." :
  /rate limit/i.test(m) ? "محاولات كتيرة. انتظر شوية وحاول تاني." : "حصل خطأ. حاول تاني.";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminChecking, setAdminChecking] = useState(false);
  const [recovering, setRecovering] = useState(false);

  useEffect(() => {
    if (!supabase) { setReady(true); return; }
    supabase.auth.getSession().then(({ data }) => { setUser(data.session?.user ?? null); setReady(true); });
    const { data } = supabase.auth.onAuthStateChange((e, s) => { if (e === "PASSWORD_RECOVERY") setRecovering(true); setUser(s?.user ?? null); });
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    setIsAdmin(false);
    if (!supabase || !user) { setAdminChecking(false); return; }
    let live = true;
    setAdminChecking(true);
    supabase.from("admins").select("user_id").eq("user_id", user.id).maybeSingle()
      .then(({ data }) => { if (live) { setIsAdmin(!!data); setAdminChecking(false); } });
    return () => { live = false; };
  }, [user?.id]); // eslint-disable-line

  const value: A = {
    user, ready, isAdmin, adminChecking, recovering, registered: !!user && !user.is_anonymous,
    name: (user?.user_metadata?.name as string) || user?.email?.split("@")[0] || (user ? "زائرنا" : ""),
    signUp: async (email, password, name) => {
      if (!supabase) return "الموقع غير موصول بقاعدة البيانات (ملف .env).";
      if (user?.is_anonymous) { // زائر نشر بدون حساب: نحوّله لحساب كامل وإعلاناته تفضل معاه
        const { error } = await supabase.auth.updateUser({ email, password, data: { name } });
        return error ? msg(error.message) : "CONFIRM";
      }
      const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { name } } });
      if (error) return msg(error.message);
      return data.session ? null : "CONFIRM";
    },
    signIn: async (email, password) => {
      if (!supabase) return "الموقع غير موصول بقاعدة البيانات (ملف .env).";
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      return error ? msg(error.message) : null;
    },
    signOut: async () => { await supabase?.auth.signOut(); },
    resetPassword: async (email) => {
      if (!supabase) return "الموقع غير موصول بقاعدة البيانات (ملف .env).";
      const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
      return error ? msg(error.message) : null;
    },
    updatePassword: async (password) => {
      if (!supabase) return "الموقع غير موصول بقاعدة البيانات (ملف .env).";
      const { error } = await supabase.auth.updateUser({ password });
      if (error) return msg(error.message);
      setRecovering(false);
      return null;
    },
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
