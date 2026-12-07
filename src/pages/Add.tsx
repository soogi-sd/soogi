import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { CATS } from "../data";
import { compress } from "../image";
import { go } from "../router";
import { useStore } from "../store";
import { useAuth } from "../auth";

const FACS = ["الحاسوب", "الهندسة", "الطب", "العلوم", "الاقتصاد", "الآداب", "التربية", "القانون", "أخرى"];
const MAX = 5;

// 0912345678 أو +249912345678 → 249912345678
export const normPhone = (v: string) => {
  let d = v.replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (d.startsWith("0")) d = "249" + d.slice(1);
  return d;
};

type Errs = Partial<Record<"title" | "cat" | "fac" | "price" | "seller" | "phone" | "desc" | "images", string>>;

export default function Add({ editId }: { editId?: string }) {
  const { addListing, updateListing, listings, mineLoaded } = useStore();
  const { user } = useAuth();
  const [f, setF] = useState({ title: "", cat: "", cond: "مستعمل" as "جديد" | "مستعمل", fac: "", price: "", seller: "", phone: "", desc: "" });
  const [images, setImages] = useState<string[]>([]);
  const [errs, setErrs] = useState<Errs>({});
  const [busy, setBusy] = useState(false);
  const edit = editId ? listings.find((l) => String(l.id) === editId) : undefined;
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (!edit || loaded) return;
    setF({ title: edit.title, cat: edit.cat, cond: edit.cond, fac: edit.fac, price: String(edit.price), seller: edit.seller, phone: "0" + edit.phone.slice(3), desc: edit.desc });
    setImages(edit.images); setLoaded(true);
  }, [edit, loaded]);
  const set = (k: keyof typeof f) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  async function onFiles(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []).filter((x) => x.type.startsWith("image/"));
    e.target.value = "";
    const room = MAX - images.length;
    if (!files.length) return;
    setBusy(true);
    try {
      const out = await Promise.all(files.slice(0, room).map((x) => compress(x)));
      setImages((l) => [...l, ...out]);
      setErrs((x) => ({ ...x, images: files.length > room ? `الحد الأقصى ${MAX} صور، أضفنا أول ${room} فقط.` : undefined }));
    } catch {
      setErrs((x) => ({ ...x, images: "ما قدرنا نقرأ إحدى الصور. جرّب صورة تانية." }));
    } finally { setBusy(false); }
  }
  const cover = (i: number) => setImages((l) => [l[i], ...l.filter((_, k) => k !== i)]);
  const drop = (i: number) => setImages((l) => l.filter((_, k) => k !== i));

  async function submit(e: FormEvent) {
    e.preventDefault();
    const er: Errs = {};
    const price = Number(f.price);
    const phone = normPhone(f.phone);
    if (f.title.trim().length < 4) er.title = "اكتب اسم الحاجة (4 حروف على الأقل).";
    if (!f.cat) er.cat = "اختر القسم.";
    if (!f.fac) er.fac = "اختر الكلية.";
    if (!(price > 0)) er.price = "اكتب السعر بالأرقام.";
    if (f.seller.trim().length < 2) er.seller = "اكتب اسمك.";
    if (!/^249\d{9}$/.test(phone)) er.phone = "رقم غير صحيح. مثال: 0912345678";
    if (f.desc.trim().length < 10) er.desc = "اكتب وصف الحاجة (10 حروف على الأقل).";
    if (!images.length) er.images = "أضف صورة واحدة على الأقل.";
    setErrs(er);
    if (Object.keys(er).length) { document.querySelector(".fld.bad")?.scrollIntoView({ block: "center" }); return; }
    setBusy(true);
    const data = { title: f.title.trim(), price, cat: f.cat, cond: f.cond, fac: f.fac, seller: f.seller.trim(), phone, desc: f.desc.trim(), images };
    const ok = edit ? await updateListing(edit, data) : await addListing(data);
    setBusy(false);
    if (ok) go(edit ? "my/saved" : "my/sent");
  }
  const cls = (k: keyof Errs) => "fld" + (errs[k] ? " bad" : "");
  const Err = ({ k }: { k: keyof Errs }) => (errs[k] ? <span className="err" role="alert">{errs[k]}</span> : null);

  if (editId && !edit) return <div className="wrap sec narrow"><div className="empty"><p>{mineLoaded ? "ما لقينا هذا الإعلان." : "جاري التحميل..."}</p><a className="btn-r" href="#/my">إعلاناتي</a></div></div>;
  return (
    <div className="wrap sec narrow">
      <div className="sec-h"><h2>{edit ? "تعديل الإعلان" : "بيع حاجتك"}</h2><p>{edit ? "بعد التعديل يرجع للمراجعة" : "الإعلان يظهر بعد موافقة الإدارة"}</p></div>
      {!edit && (!user || user.is_anonymous) && <div className="note">تقدر تنشر بدون حساب. لو عايز تعدّل أو تحذف إعلانك من أي جهاز، <a href="#/login">سجّل حساب</a> (ولو نشرت قبله، إعلاناتك تفضل معاك).</div>}
      <form className="form" onSubmit={submit} noValidate>
        <div className={cls("images")}>
          <label>الصور <small>(حتى {MAX} صور، أول صورة هي الغلاف)</small></label>
          <div className="photos">
            {images.map((src, i) => (
              <div className="ph" key={i}>
                <img src={src} alt={"صورة " + (i + 1)} />
                {i === 0 ? <em>الغلاف</em> : <button type="button" onClick={() => cover(i)}>اجعلها الغلاف</button>}
                <button type="button" className="x" onClick={() => drop(i)} aria-label="حذف الصورة">✕</button>
              </div>
            ))}
            {images.length < MAX && (
              <label className="ph add">
                <input type="file" accept="image/*" multiple onChange={onFiles} disabled={busy} />
                <span>{busy ? "لحظة..." : "+ أضف صور"}</span>
              </label>
            )}
          </div>
          <Err k="images" />
        </div>
        <div className={cls("title")}><label htmlFor="t">اسم الحاجة</label><input id="t" value={f.title} onChange={set("title")} maxLength={80} placeholder="مثال: لابتوب HP رام 8" /><Err k="title" /></div>
        <div className="two">
          <div className={cls("cat")}><label htmlFor="c">القسم</label>
            <select id="c" value={f.cat} onChange={set("cat")}><option value="">اختر القسم</option>{CATS.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select><Err k="cat" /></div>
          <div className={cls("fac")}><label htmlFor="fc">الكلية</label>
            <select id="fc" value={f.fac} onChange={set("fac")}><option value="">اختر الكلية</option>{FACS.map((x) => <option key={x}>{x}</option>)}</select><Err k="fac" /></div>
        </div>
        <div className="fld"><label>الحالة</label>
          <div className="seg">{(["مستعمل", "جديد"] as const).map((c) => (
            <button type="button" key={c} className={f.cond === c ? "on" : ""} aria-pressed={f.cond === c} onClick={() => setF({ ...f, cond: c })}>{c}</button>
          ))}</div></div>
        <div className={cls("price")}><label htmlFor="p">السعر (ج.س)</label><input id="p" inputMode="numeric" value={f.price} onChange={(e) => setF({ ...f, price: e.target.value.replace(/\D/g, "") })} placeholder="مثال: 25000" /><Err k="price" /></div>
        <div className={cls("desc")}><label htmlFor="d">الوصف</label><textarea id="d" rows={4} value={f.desc} onChange={set("desc")} maxLength={500} placeholder="الحالة، المواصفات، سبب البيع..." /><Err k="desc" /></div>
        <div className="two">
          <div className={cls("seller")}><label htmlFor="s">اسمك</label><input id="s" value={f.seller} onChange={set("seller")} maxLength={40} /><Err k="seller" /></div>
          <div className={cls("phone")}><label htmlFor="ph">رقم واتساب</label><input id="ph" inputMode="tel" value={f.phone} onChange={set("phone")} placeholder="0912345678" /><Err k="phone" /></div>
        </div>
        <p className="muted hint">رقمك يظهر للمشترين للتواصل معك واتساب، فاكتبه صحيح.</p>
        <button className="btn-r big" type="submit" disabled={busy}>{busy ? "جاري الحفظ..." : edit ? "احفظ التعديل" : "أرسل للمراجعة"}</button>
      </form>
    </div>
  );
}
