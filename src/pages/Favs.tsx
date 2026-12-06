import ProductCard from "../components/ProductCard";
import { Item, getItem } from "../data";
import { useStore } from "../store";

export default function Favs() {
  const { favs } = useStore();
  const l = favs.map(getItem).filter(Boolean) as Item[];
  return (
    <div className="wrap sec">
      <div className="sec-h"><h2>المفضلة</h2><p>{l.length} حاجة</p></div>
      {l.length ? <div className="pgrid">{l.map((it) => <ProductCard key={it.id} it={it} />)}</div>
        : <div className="empty"><p>ما أضفت حاجة للمفضلة بعد.</p><a className="btn-r" href="#/">تصفح الإعلانات</a></div>}
    </div>
  );
}
