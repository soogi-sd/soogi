import { useState } from "react";
import { Pic } from "../components/ProductCard";
import { CATS, money } from "../data";
import { useStore } from "../store";
import { useAuth } from "../auth";

const ST = { pending: ["قيد المراجعة", "st-p"], approved: ["منشور", "st-a"], rejected: ["مرفوض", "st-r"] } as const;

export default function MyAds({ sent, saved }: { sent?: boolean; saved?: boolean }) {
  const { listings, removeListing, setSold } = useStore();
  const [ask, setAsk] = useState<number | null>(null);
  const { user, ready } = useAuth();
  if (ready && !user) return <div className="wrap sec narrow"><div className="empty"><p>سجّل دخولك عشان تشوف إعلاناتك.</p><a className="btn-r" href="#/login">دخول / حساب جديد</a></div></div>;
  return (
    <div className="wrap sec narrow">
      <div className="sec-h"><h2>إعلاناتي</h2><a href="#/add">+ إعلان جديد</a></div>
      {sent && <div className="note ok">وصلنا إعلانك، وسيظهر في السوق بعد موافقة الإدارة.</div>}
      {saved && <div className="note ok">تم حفظ التعديل. الإعلان رجع للمراجعة وسيظهر بعد موافقة الإدارة.</div>}
      {!listings.length ? (
        <div className="empty"><p>ما عندك إعلانات بعد.</p><a className="btn-r" href="#/add">بيع حاجتك</a></div>
      ) : listings.map((l) => {
        const cat = CATS.find((c) => c.id === l.cat);
        const [label, cls] = ST[l.status];
        return (
          <div className="myad" key={l.id}>
            <Pic it={{ e: cat?.e ?? "🛍️", h: 210, title: l.title, images: l.images }} />
            <div>
              <b>{l.title}</b>
              <div className="pprice">{money(l.price)}</div>
              <small className="muted">{cat?.name} · {l.cond} · {l.fac} · {l.images.length} صور</small>
              <div>
                <span className={"st " + cls}>{label}</span>
                {l.sold && <span className="st st-s">تم البيع</span>}
                {l.status === "approved" && !l.sold && <a className="lnk-r" href={"#/item/" + l.id}> عرض في السوق</a>}
                {l.reason && <small className="muted"> السبب: {l.reason}</small>}
              </div>
            </div>
            {ask === l.id ? (
              <div className="ask"><button className="rm" onClick={() => { removeListing(l); setAsk(null); }}>تأكيد الحذف</button><button className="lnk" onClick={() => setAsk(null)}>إلغاء</button></div>
            ) : (
              <div className="ask">
                <a className="lnk-r" href={"#/edit/" + l.id}>تعديل</a>
                {l.status === "approved" && <button className="lnk-r linkbtn" onClick={() => setSold(l, !l.sold)}>{l.sold ? "إعادة للسوق" : "تم البيع"}</button>}
                <button className="rm" onClick={() => setAsk(l.id)}>حذف</button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
