import { useEffect, useState } from "react";

const SLIDES = [
  { t: "بيع حاجاتك لزملائك", s: "كتب، لابتوبات، أدوات وأكتر. أنشئ إعلانك في دقائق.", c: "var(--h1a)", c2: "var(--h1b)", e: "🛍️", b: "بيع حاجتك", href: "#/add" },
  { t: "ابدأ سمسترك بسعر أحسن", s: "كتب وشيتات السمستر بأسعار الطلاب.", c: "var(--h2a)", c2: "var(--h2b)", e: "📚", b: "تصفح الكتب والشيتات", href: "#/cat/books" },
  { t: "لابتوبات وإلكترونيات", s: "أجهزة مستعملة بحالة ممتازة من الطلاب.", c: "var(--h3a)", c2: "var(--h3b)", e: "💻", b: "تصفح الأجهزة", href: "#/cat/computers" },
];

export default function Hero() {
  const [i, setI] = useState(0);
  const n = SLIDES.length;
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), 5000);
    return () => clearInterval(t);
  }, [n]);
  const s = SLIDES[i];
  return (
    <section className="wrap hero-wrap" aria-roledescription="carousel">
      <div className="hero" style={{ background: `linear-gradient(120deg, ${s.c}, ${s.c2})` }}>
        <div className="hero-txt">
          <h2>{s.t}</h2>
          <p>{s.s}</p>
          <a className="btn-w" href={s.href}>{s.b}</a>
        </div>
        <div className="hero-art" aria-hidden="true">{s.e}</div>
      </div>
      <button className="nav-btn nav-r" onClick={() => setI((i + 1) % n)} aria-label="التالي">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 6 6 6-6 6"/></svg>
      </button>
      <button className="nav-btn nav-l" onClick={() => setI((i + n - 1) % n)} aria-label="السابق">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m15 6-6 6 6 6"/></svg>
      </button>
      <div className="dots">{SLIDES.map((_, k) => <button key={k} className={k === i ? "on" : ""} onClick={() => setI(k)} aria-label={"شريحة " + (k + 1)} />)}</div>
    </section>
  );
}
