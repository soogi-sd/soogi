import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../auth";
import { Pic } from "../components/ProductCard";
import { CATS, money } from "../data";
import { Listing, fromRow, useStore } from "../store";
import { deleteImages, supabase } from "../supabase";
import "./admin.css";

const REASONS = ["الصور غير واضحة", "السعر غير مناسب", "إعلان مكرر", "محتوى غير مسموح", "معلومات ناقصة"];
type Report = { id: number; listing_id: number; reason: string; note: string | null; created_at: string };
const TABS = [["pending", "قيد المراجعة"], ["approved", "منشور"], ["rejected", "مرفوض"]] as const;

type Act = { setStatus: (l: Listing, s: Listing["status"], reason?: string) => void; remove: (l: Listing) => void };

function Card({ l, act }: { l: Listing; act: Act }) {
  const [pic, setPic] = useState(0);
  const [rej, setRej] = useState(false);
  const [reason, setReason] = useState("");
  const cat = CATS.find((c) => c.id === l.cat);
  const view = { e: cat?.e ?? "🛍️", h: 210, title: l.title, images: l.images };
  return (
    <article className="adm-card">
      <div className="adm-gal">
        <Pic it={view} i={pic} big />
        <div className="adm-th">{l.images.map((_, i) => (
          <button key={i} className={i === pic ? "on" : ""} onClick={() => setPic(i)} aria-label={"صورة " + (i + 1)}><Pic it={view} i={i} /></button>
        ))}</div>
      </div>
      <div className="adm-body">
        <h3>{l.title}</h3>
        <div className="pprice">{money(l.price)}</div>
        <dl className="adm-facts">
          <div><dt>القسم</dt><dd>{cat?.name}</dd></div><div><dt>الحالة</dt><dd>{l.cond}</dd></div>
          <div><dt>الكلية</dt><dd>{l.fac}</dd></div><div><dt>البائع</dt><dd>{l.seller}</dd></div>
          <div><dt>الرقم</dt><dd dir="ltr">+{l.phone}</dd></div><div><dt>التاريخ</dt><dd>{new Date(l.created).toLocaleDateString("ar")}</dd></div>
        </dl>
        <p className="muted">{l.desc}</p>
        {l.reason && <p className="adm-why">سبب الرفض: {l.reason}</p>}
        {rej ? (
          <div className="adm-rej">
            <div className="chips">{REASONS.map((r) => <button type="button" key={r} className={reason === r ? "on" : ""} onClick={() => setReason(r)}>{r}</button>)}</div>
            <input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="اكتب سبب الرفض" aria-label="سبب الرفض" maxLength={120} />
            <div className="row">
              <button className="btn-r" disabled={!reason.trim()} onClick={() => { act.setStatus(l, "rejected", reason.trim()); setRej(false); }}>تأكيد الرفض</button>
              <button className="btn-o" onClick={() => setRej(false)}>إلغاء</button>
            </div>
          </div>
        ) : (
          <div className="row">
            {l.status !== "approved" && <button className="btn-g" onClick={() => act.setStatus(l, "approved")}>قبول ونشر</button>}
            {l.status === "pending" && <button className="btn-o" onClick={() => setRej(true)}>رفض</button>}
            {l.status === "approved" && <button className="btn-o" onClick={() => act.setStatus(l, "pending")}>إلغاء النشر</button>}
            {l.status === "rejected" && <button className="btn-o" onClick={() => act.setStatus(l, "pending")}>إعادة للمراجعة</button>}
            <a className="btn-o" target="_blank" rel="noopener noreferrer" href={`https://wa.me/${l.phone}`}>واتساب البائع</a>
            <button className="rm" onClick={() => { if (confirm("حذف الإعلان نهائياً؟")) act.remove(l); }}>حذف</button>
          </div>
        )}
      </div>
    </article>
  );
}

export default function Admin() {
  const { user, ready, isAdmin, adminChecking } = useAuth();
  const { refreshMarket, say } = useStore();
  const [all, setAll] = useState<Listing[]>([]);
  const [tab, setTab] = useState<Listing["status"] | "reports">("pending");
  const [reports, setReports] = useState<Report[]>([]);
  const [busy, setBusy] = useState(true);

  const load = useCallback(async () => {
    if (!supabase) return;
    const { data, error } = await supabase.from("listings").select("*").order("created_at", { ascending: false });
    if (error) say("ما قدرنا نجيب الإعلانات."); else setAll((data ?? []).map(fromRow));
    const r = await supabase.from("reports").select("*").order("created_at", { ascending: false });
    if (!r.error) setReports((r.data ?? []) as Report[]);
    setBusy(false);
  }, [say]);
  useEffect(() => { if (isAdmin) load(); }, [isAdmin, load]);

  if (!ready) return null;
  if (!user) return <div className="wrap sec narrow"><div className="empty"><p>سجّل دخولك بحساب الإدارة.</p><a className="btn-r" href="#/login">دخول</a></div></div>;
  if (adminChecking) return <div className="wrap sec narrow"><div className="empty"><p>جاري التحقق من الصلاحية...</p></div></div>;
  if (!isAdmin) return <div className="wrap sec narrow"><div className="empty"><p>هذا الحساب ({user.email ?? "زائر"}) ما عنده صلاحية الإدارة.</p><a className="btn-r" href="#/">الرئيسية</a></div></div>;

  const act: Act = {
    setStatus: async (l, status, reason) => {
      const { error } = await supabase!.from("listings").update({ status, reason: status === "rejected" ? reason : null }).eq("id", l.id);
      if (error) return say("ما قدرنا نحدّث الإعلان.");
      say(status === "approved" ? "تم قبول الإعلان ونشره" : status === "rejected" ? "تم رفض الإعلان" : "رجع الإعلان للمراجعة");
      await Promise.all([load(), refreshMarket()]);
    },
    remove: async (l) => {
      const { error } = await supabase!.from("listings").delete().eq("id", l.id);
      if (error) return say("ما قدرنا نحذف الإعلان.");
      await deleteImages(l.images);
      say("تم حذف الإعلان");
      await Promise.all([load(), refreshMarket()]);
    },
  };
  const list = tab === "reports" ? [] : all.filter((l) => l.status === tab);
  return (
    <div className="wrap sec">
      <div className="sec-h"><h2>لوحة الإدارة</h2><button className="rm" onClick={load}>تحديث</button></div>
      <div className="adm-tabs" role="tablist">
        {TABS.map(([k, t]) => (
          <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>
            {t} <i>{all.filter((l) => l.status === k).length}</i>
          </button>
        ))}
        <button role="tab" aria-selected={tab === "reports"} className={tab === "reports" ? "on" : ""} onClick={() => setTab("reports")}>
          البلاغات <i>{reports.length}</i>
        </button>
      </div>
      {tab === "reports" ? (
        reports.length ? reports.map((r) => {
          const l = all.find((x) => x.id === r.listing_id);
          return (
            <div className="seller" key={r.id}>
              <h3>{l ? l.title : "إعلان محذوف"}</h3>
              <p><b>السبب:</b> {r.reason}{r.note ? " — " + r.note : ""}</p>
              <small className="muted">{new Date(r.created_at).toLocaleDateString("ar")}</small>
              <div className="row" style={{ marginTop: 10 }}>
                {l && <a className="btn-o" href={"#/item/" + l.id}>فتح الإعلان</a>}
                {l && l.status === "approved" && <button className="btn-o" onClick={() => act.setStatus(l, "pending")}>إلغاء النشر</button>}
                <button className="btn-g" onClick={async () => { await supabase!.from("reports").delete().eq("id", r.id); load(); }}>تجاهل البلاغ</button>
              </div>
            </div>
          );
        }) : <div className="empty"><p>ما في بلاغات.</p></div>
      ) : null}
      {tab === "reports" ? null : busy ? <div className="empty"><p>جاري التحميل...</p></div>
        : list.length ? list.map((l) => <Card key={l.id} l={l} act={act} />) : <div className="empty"><p>ما في إعلانات في هذا القسم.</p></div>}
    </div>
  );
}
