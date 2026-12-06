import { CATS } from "../data";

export default function Categories({ active }: { active?: string }) {
  return (
    <nav className="wrap cat-row" aria-label="الأقسام">
      {CATS.map((c) => (
        <a key={c.id} href={"#/cat/" + c.id} className={"cat-tile" + (active === c.id ? " on" : "")}
           style={{ background: `linear-gradient(180deg, ${c.from}, ${c.to})` }}>
          <span className="cat-img">{c.e}</span>
          <span className="cat-name">{c.name}</span>
        </a>
      ))}
    </nav>
  );
}
