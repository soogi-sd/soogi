import { CSSProperties } from "react";
import { Item, money } from "../data";
import { useStore } from "../store";

type PicItem = { e: string; h: number; title: string; images?: string[] };

export function Pic({ it, i = 0, big = false }: { it: PicItem; i?: number; big?: boolean }) {
  const style = { "--h": (it.h + i * 18) % 360 } as CSSProperties;
  return (
    <div className={"pic" + (big ? " big" : "")} style={style} role="img" aria-label={it.title}>
      {it.images?.[i] ? <img src={it.images[i]} alt="" loading="lazy" decoding="async" /> : <span>{it.e}</span>}
    </div>
  );
}

export default function ProductCard({ it }: { it: Item }) {
  const { favs, toggleFav } = useStore();
  const on = favs.includes(it.id);
  return (
    <article className="pcard">
      <button className={"heart" + (on ? " on" : "")} onClick={() => toggleFav(it.id)} aria-label="المفضلة" aria-pressed={on}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2"><path d="M12 21s-8-5.2-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.8-8 11-8 11z"/></svg>
      </button>
      <a href={"#/item/" + it.id}>
        <Pic it={it} />
        <div className="pinfo">
          <span className={"tag" + (it.cond === "جديد" ? " new" : "")}>{it.cond}</span>
          <h3>{it.title}</h3>
          <small>{it.fac}</small>
          <div className="pprice">{money(it.price)}</div>
        </div>
      </a>
    </article>
  );
}
