import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_KEY as string | undefined;

// pkce: روابط الإيميل (تأكيد الحساب / استعادة كلمة السر) ترجع بـ ?code= بدل # عشان ما تتعارض مع روابط الموقع
export const supabase = url && key ? createClient(url, key, { auth: { flowType: "pkce" } }) : null;
export const BUCKET = "listing-images";

// يستخرج مسار الملف من رابط الصورة العام عشان نحذفه من التخزين
export async function deleteImages(urls: string[]) {
  if (!supabase) return;
  const paths = urls.map((u) => u.split("/" + BUCKET + "/")[1]?.split("?")[0]).filter(Boolean) as string[];
  if (paths.length) await supabase.storage.from(BUCKET).remove(paths);
}
