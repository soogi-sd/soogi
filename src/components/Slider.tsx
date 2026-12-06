import { ReactNode, useRef } from "react";

export default function Slider({ title, link, children }: { title: string; link?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (d: number) => ref.current?.scrollBy({ left: d * (ref.current.clientWidth * 0.8), behavior: "smooth" });
  return (
    <section className="wrap sec">
      <div className="sec-h">
        <h2>{title}</h2>
        {link && <a href={link}>عرض الكل</a>}
      </div>
      <div className="slider">
        <button className="nav-btn nav-r" onClick={() => move(-1)} aria-label="التالي">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 6 6 6-6 6"/></svg>
        </button>
        <div className="track" ref={ref}>{children}</div>
        <button className="nav-btn nav-l" onClick={() => move(1)} aria-label="السابق">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m15 6-6 6 6 6"/></svg>
        </button>
      </div>
    </section>
  );
}
