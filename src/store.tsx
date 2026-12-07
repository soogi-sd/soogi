import { createContext, useCallback, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { useAuth } from "./auth";
import { BASE_ITEMS, CATS, Item } from "./data";
import { SHOW_DEMO } from "./config";
import { BUCKET, deleteImages, supabase } from "./supabase";

export type Listing = {
  id: number; title: string; price: number; cat: string; cond: "جديد" | "مستعمل";
  fac: string; seller: string; phone: string; desc: string; images: string[]; sold: boolean;
  status: "pending" | "approved" | "rejected"; reason?: string; created: number;
};
// الصور: data URL للصورة الجديدة، ورابط للصورة المرفوعة من قبل
export type NewListing = Omit<Listing, "id" | "status" | "created" | "reason" | "sold">;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const fromRow = (r: any): Listing => ({
  id: r.id, title: r.title, price: r.price, cat: r.cat, cond: r.cond, fac: r.fac, seller: r.seller, phone: r.phone,
  desc: r.descr, images: r.images ?? [], sold: !!r.sold, status: r.status, reason: r.reason ?? undefined, created: Date.parse(r.created_at),
});

type Ctx = {
  cart: number[]; favs: number[]; recent: number[]; listings: Listing[]; mineLoaded: boolean; loading: boolean;
  toggleCart: (id: number) => void; toggleFav: (id: number) => void; addRecent: (id: number) => void;
  addListing: (l: NewListing) => Promise<boolean>;
  updateListing: (old: Listing, l: NewListing) => Promise<boolean>;
  removeListing: (l: Listing) => Promise<void>;
  setSold: (l: Listing, sold: boolean) => Promise<void>;
  refreshMarket: () => Promise<void>;
  items: Item[]; getItem: (id: number | string) => Item | undefined;
  toast: string; say: (t: string) => void;
};
const S = createContext<Ctx>(null as unknown as Ctx);
export const useStore = () => useContext(S);

function load(k: string): number[] {
  try { return JSON.parse(localStorage.getItem("soogi_" + k) || "[]"); } catch { return []; }
}
function save(k: string, v: unknown) {
  try { localStorage.setItem("soogi_" + k, JSON.stringify(v)); } catch { /* ignore */ }
}

// سبب الفشل التقني (يظهر في الرسالة عشان نعرف المشكلة)
const why = (e: unknown) => { const m = (e as { message?: string })?.message; return m ? ` (${m})` : ""; };

const toItem = (l: Listing): Item => ({
  id: l.id, title: l.title, price: l.price, cat: l.cat, cond: l.cond, fac: l.fac, seller: l.seller, phone: l.phone,
  e: CATS.find((c) => c.id === l.cat)?.e ?? "🛍️", h: l.id % 360, n: l.images.length, desc: l.desc, views: 0, images: l.images,
});

export function StoreProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [cart, setCart] = useState<number[]>(() => load("cart"));
  const [favs, setFavs] = useState<number[]>(() => load("favs"));
  const [recent, setRecent] = useState<number[]>(() => load("recent"));
  const [market, setMarketList] = useState<Listing[]>([]);
  const [listings, setListings] = useState<Listing[]>([]); // إعلاناتي
  const [mineLoaded, setMineLoaded] = useState(false);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState("");
  useEffect(() => save("cart", cart), [cart]);
  useEffect(() => save("favs", favs), [favs]);
  useEffect(() => save("recent", recent), [recent]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), toast.length > 40 ? 8000 : 2400); return () => clearTimeout(t); }, [toast]);

  const refreshMarket = useCallback(async () => {
    if (!supabase) { setLoading(false); return; }
    const { data, error } = await supabase.from("listings").select("*").eq("status", "approved").eq("sold", false).order("created_at", { ascending: false });
    if (!error && data) setMarketList(data.map(fromRow));
    setLoading(false);
  }, []);
  const refreshMine = useCallback(async (uid?: string) => {
    const id = uid ?? user?.id;
    if (!supabase || !id) { setListings([]); setMineLoaded(true); return; }
    const { data, error } = await supabase.from("listings").select("*").eq("user_id", id).order("created_at", { ascending: false });
    if (!error && data) setListings(data.map(fromRow));
    setMineLoaded(true);
  }, [user]);
  useEffect(() => { refreshMarket(); }, [refreshMarket]);
  useEffect(() => { setMineLoaded(false); refreshMine(); }, [refreshMine]);

  // الإعلانات المقبولة تدخل السوق (الأحدث في الآخر لأن الرئيسية تعكس الترتيب)
  const items = useMemo(() => [...(SHOW_DEMO ? BASE_ITEMS : []), ...[...market].reverse().map(toItem)], [market]);
  const getItem = useCallback((id: number | string) => items.find((i) => i.id === Number(id)), [items]);

  // النشر بدون حساب: لو الزائر ما مسجّل نفتح له جلسة مجهولة (تحتاج تفعيل Anonymous sign-ins في Supabase)
  async function ensureUid(): Promise<string> {
    if (user) return user.id;
    const { data: s } = await supabase!.auth.getSession();
    if (s.session?.user) return s.session.user.id;
    const { data, error } = await supabase!.auth.signInAnonymously();
    if (error || !data.user) throw error ?? new Error("no session");
    return data.user.id;
  }

  // يرفع الصور الجديدة (data URL) ويترك الروابط القديمة كما هي
  async function uploadAll(srcs: string[], paths: string[], uid: string): Promise<string[]> {
    const urls: string[] = [];
    for (let i = 0; i < srcs.length; i++) {
      if (!srcs[i].startsWith("data:")) { urls.push(srcs[i]); continue; }
      const blob = await (await fetch(srcs[i])).blob();
      let path = "", err: unknown = null;
      for (let t = 0; t < 2; t++) { // محاولتين لكل صورة (الشبكة ممكن تقطع)
        path = `${uid}/${Date.now()}-${i}-${t}.jpg`;
        const { error } = await supabase!.storage.from(BUCKET).upload(path, blob, { contentType: "image/jpeg" });
        err = error;
        if (!error) break;
      }
      if (err) throw err;
      paths.push(path);
      urls.push(supabase!.storage.from(BUCKET).getPublicUrl(path).data.publicUrl);
    }
    return urls;
  }
  const row = (l: NewListing, urls: string[]) => ({
    title: l.title, price: l.price, cat: l.cat, cond: l.cond, fac: l.fac, seller: l.seller, phone: l.phone, descr: l.desc, images: urls,
  });

  const flip = (l: number[], id: number) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]);
  const value: Ctx = {
    cart, favs, recent, listings, mineLoaded, loading, toast, say: setToast, refreshMarket, items, getItem,
    toggleCart: (id) => { setCart((l) => flip(l, id)); setToast(cart.includes(id) ? "تمت الإزالة من سلتي" : "تمت الإضافة إلى سلتي"); },
    toggleFav: (id) => { setFavs((l) => flip(l, id)); setToast(favs.includes(id) ? "تمت الإزالة من المفضلة" : "تمت الإضافة إلى المفضلة"); },
    addRecent: (id) => setRecent((l) => [id, ...l.filter((x) => x !== id)].slice(0, 8)),
    addListing: async (l) => {
      if (!supabase) { setToast("الموقع غير موصول بقاعدة البيانات."); return false; }
      const paths: string[] = [];
      try {
        const uid = await ensureUid();
        const urls = await uploadAll(l.images, paths, uid);
        const { error } = await supabase.from("listings").insert(row(l, urls));
        if (error) throw error;
        await refreshMine(uid);
        return true;
      } catch (e) {
        console.error("addListing failed:", e);
        if (paths.length) await supabase.storage.from(BUCKET).remove(paths);
        setToast("ما قدرنا ننشر الإعلان" + why(e) + ". حاول تاني.");
        return false;
      }
    },
    updateListing: async (old, l) => {
      if (!supabase || !user) { setToast("سجّل دخولك أولاً."); return false; }
      const paths: string[] = [];
      try {
        const urls = await uploadAll(l.images, paths, user.id);
        const { data, error } = await supabase.from("listings").update({ ...row(l, urls), status: "pending", reason: null }).eq("id", old.id).select("id");
        if (error || !data?.length) throw error ?? new Error("no rows");
        await deleteImages(old.images.filter((u) => !urls.includes(u)));
        await Promise.all([refreshMine(), refreshMarket()]);
        return true;
      } catch (e) {
        console.error("updateListing failed:", e);
        if (paths.length) await supabase.storage.from(BUCKET).remove(paths);
        setToast("ما قدرنا نحفظ التعديل" + why(e) + ". حاول تاني.");
        return false;
      }
    },
    setSold: async (l, sold) => {
      if (!supabase) return;
      const { error } = await supabase.rpc("set_sold", { p_id: l.id, p_sold: sold });
      if (error) { setToast("ما قدرنا نغيّر الحالة. تأكد إنك شغّلت migration-2.sql."); return; }
      await Promise.all([refreshMine(), refreshMarket()]);
      setToast(sold ? "تم تعليم الإعلان كمباع" : "رجع الإعلان للسوق");
    },
    removeListing: async (l) => {
      if (!supabase) return;
      const { error } = await supabase.from("listings").delete().eq("id", l.id);
      if (error) { setToast("ما قدرنا نحذف الإعلان."); return; }
      await deleteImages(l.images);
      await Promise.all([refreshMine(), refreshMarket()]);
      setToast("تم حذف الإعلان");
    },
  };
  return <S.Provider value={value}>{children}</S.Provider>;
}
