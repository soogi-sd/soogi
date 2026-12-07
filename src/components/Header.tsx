import { FormEvent, useState } from "react";
import { CATS } from "../data";
import { go } from "../router";
import { useStore } from "../store";
import { useAuth } from "../auth";
import Logo from "./Logo";
import KufiName from "./KufiName";
import { CatIcon } from "../icons";

export default function Header() {
  const { cart, favs } = useStore();
  const { user, name, isAdmin, registered } = useAuth();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const submit = (e: FormEvent) => { e.preventDefault(); if (q.trim().length > 1) go("search/" + encodeURIComponent(q.trim())); };
  return (
    <header className="hdr">
      <div className="hdr-top">
        <div className="wrap hdr-top-in">
          <div className="deliver">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>
            <div><p><b>التسليم بالاتفاق بين البائع والمشتري</b></p><small>بدون شحن، والدفع للبائع مباشرة</small></div>
          </div>
          <div className="top-links">
            {isAdmin && <a href="#/admin">الإدارة</a>}
            {registered && <a href="#/login">حسابي</a>}
            <a href="#/points">نصائح السلامة</a>
          </div>
        </div>
      </div>
      <div className="hdr-main">
        <div className="wrap hdr-main-in">
          <a href="#/" className="logo" aria-label="بيناتنا">
            <Logo />
            <span className="logo-txt"><KufiName height={38} /><small>سوق الطلاب</small></span>
          </a>
          <div className="shopby">
            <button className="shopby-btn" onClick={() => setOpen(!open)} aria-expanded={open}>
              <span className="grid4"><i/><i/><i/><i/></span>
              <span><small>تسوق حسب</small><b>الأقسام</b></span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m6 9 6 6 6-6"/></svg>
            </button>
            {open && (
              <div className="menu" onClick={() => setOpen(false)}>
                {CATS.map((c) => <a key={c.id} href={"#/cat/" + c.id}><span className="menu-ic"><CatIcon id={c.id} size={20} /></span>{c.name}</a>)}
                <a href="#/cat/all"><span className="menu-ic">★</span>كل الإعلانات</a>
              </div>
            )}
          </div>
          <form className="search" onSubmit={submit} role="search">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5" style={{ stroke: "var(--primary-500)" }}/></svg>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث في بيناتنا" aria-label="بحث" />
          </form>
          <a href="#/add" className="sell">بيع حاجتك</a>
          <a href={user ? "#/my" : "#/login"} className="acct">
            <svg width="38" height="38" viewBox="0 0 24 24" fill="none" style={{ stroke: "var(--primary-500)" }} strokeWidth="1.6"><circle cx="12" cy="12" r="10.5"/><circle cx="12" cy="9.5" r="3.2"/><path d="M5.5 19c1.5-3 4-4 6.5-4s5 1 6.5 4"/></svg>
            <span><small>مرحباً، {user ? name : "زائرنا"}</small><b>{user ? "إعلاناتي" : "تسجيل الدخول"}</b></span>
          </a>
          <a href="#/favs" className="ico" aria-label="المفضلة">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M12 21s-8-5.2-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.8-8 11-8 11z"/></svg>
            {favs.length > 0 && <em>{favs.length}</em>}
          </a>
          <a href="#/cart" className="ico" aria-label="سلتي">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M2 3h3l2.6 12.4a1 1 0 0 0 1 .8h9a1 1 0 0 0 1-.8L20 7H6"/><circle cx="9" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/></svg>
            {cart.length > 0 && <em>{cart.length}</em>}
          </a>
        </div>
      </div>
    </header>
  );
}
