import { useEffect, useState } from "react";
import ProductCard, { Pic } from "../components/ProductCard";
import Slider from "../components/Slider";
import { getCat, money } from "../data";
import { useStore } from "../store";
import { useAuth } from "../auth";
import { supabase } from "../supabase";
import { go } from "../router";

const REPORT = ["إعلان مخالف أو ممنوع", "احتيال أو سعر غير حقيقي", "إعلان مكرر", "الحاجة تم بيعها", "سبب آخر"];

export default function Product({ id }: { id: string }) {
  const { cart, favs, toggleCart, toggleFav, addRecent, say, items: ITEMS, getItem } = useStore();
  const it = getItem(id);
  const { user } = useAuth();
  const [rep, setRep] = useState<null | { reason: string; note: string }>(null);
  const [pic, setPic] = useState(0);
  useEffect(() => { setPic(0); if (it) addRecent(it.id); }, [id]); // eslint-disable-line
  if (!it) return <div className="wrap sec"><div className="empty"><p>الحاجة غير موجودة.</p><a className="btn-r" href="#/">الرئيسية</a></div></div>;
  const cat = getCat(it.cat)!;
  const sim = ITEMS.filter((x) => x.cat === it.cat && x.id !== it.id);
  const msg = encodeURIComponent(`السلام عليكم، شفت إعلانك في بيناتنا: ${it.title} (${money(it.price)}). ما زالت متاحة؟`);
  return (
    <>
      <div className="wrap crumbs"><a href="#/">الرئيسية</a> / <a href={"#/cat/" + cat.id}>{cat.name}</a></div>
      <div className="wrap prod">
        <div className="gal">
          <div className="gal-main"><Pic it={it} i={pic} big /></div>
          {it.n > 1 && <div className="thumbs">{Array.from({ length: it.n }, (_, k) => (
            <button key={k} className={k === pic ? "on" : ""} onClick={() => setPic(k)} aria-label={"صورة " + (k + 1)}><Pic it={it} i={k} /></button>
          ))}</div>}
        </div>
        <div className="pdet">
          <h1>{it.title}</h1>
          <div className="pdet-price">{money(it.price)}</div>
          <p className="muted">{it.desc}</p>
          <dl className="facts">
            <div><dt>الحالة</dt><dd>{it.cond}</dd></div>
            <div><dt>الكلية</dt><dd>{it.fac}</dd></div>
            <div><dt>القسم</dt><dd>{cat.name}</dd></div>
            <div><dt>البائع</dt><dd>{it.seller}</dd></div>
          </dl>
          <div className="row">
            <button className="btn-r" onClick={() => toggleCart(it.id)}>{cart.includes(it.id) ? "إزالة من سلتي" : "أضف إلى سلتي"}</button>
            <a className="btn-g" target="_blank" rel="noopener noreferrer" href={`https://wa.me/${it.phone}?text=${msg}`}>تواصل واتساب</a>
            <button className="btn-o" onClick={() => toggleFav(it.id)}>{favs.includes(it.id) ? "♥ في المفضلة" : "♡ أضف للمفضلة"}</button>
          </div>
          {it.id >= 1000 && (rep ? (
            <form className="repbox" onSubmit={async (e) => {
              e.preventDefault();
              if (!supabase) return;
              const { error } = await supabase.from("reports").insert({ listing_id: it.id, reason: rep.reason, note: rep.note.trim() || null });
              setRep(null);
              say(!error ? "وصلنا بلاغك، شكراً." : error.code === "23505" ? "بلّغت عن هذا الإعلان من قبل." : "ما قدرنا نرسل البلاغ.");
            }}>
              <select value={rep.reason} onChange={(e) => setRep({ ...rep, reason: e.target.value })} aria-label="سبب البلاغ">{REPORT.map((r) => <option key={r}>{r}</option>)}</select>
              <input value={rep.note} onChange={(e) => setRep({ ...rep, note: e.target.value })} placeholder="تفاصيل (اختياري)" maxLength={300} aria-label="تفاصيل" />
              <div className="row"><button className="btn-r" type="submit">إرسال البلاغ</button><button className="btn-o" type="button" onClick={() => setRep(null)}>إلغاء</button></div>
            </form>
          ) : <button className="lnk-r linkbtn" onClick={() => (user ? setRep({ reason: REPORT[0], note: "" }) : go("login"))}>بلّغ عن هذا الإعلان</button>)}
        </div>
      </div>
      {sim.length > 0 && <Slider title="منتجات مشابهة">{sim.map((x) => <ProductCard key={x.id} it={x} />)}</Slider>}
    </>
  );
}
