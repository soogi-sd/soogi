import { CATS } from "../data";
import { CatIcon } from "../icons";

export default function Categories({ active }: { active?: string }) {
  return (
    <nav className="wrap cat-row" aria-label="الأقسام">
      {CATS.map((c) => (
        <a key={c.id} href={"#/cat/" + c.id} className={"cat-tile" + (active === c.id ? " on" : "")}
           style={{ background: `linear-gradient(180deg, ${c.from}, ${c.to})` }}>
          <span className="cat-img"><CatIcon id={c.id} size={26} /></span>
          <span className="cat-name">{c.name}</span>
        </a>
      ))}
    </nav>
  );
}
