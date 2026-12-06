import { useMemo, useState } from "react";
import Categories from "../components/Categories";
import ProductCard from "../components/ProductCard";
import { getCat } from "../data";
import { useStore } from "../store";

export default function Listing({ catId, query }: { catId?: string; query?: string }) {
  const { items: ITEMS } = useStore();
  const [cond, setCond] = useState("");
  const [sort, setSort] = useState("new");
  const title = query ? "نتائج البحث: " + query : catId === "all" || !catId ? "كل الإعلانات" : getCat(catId)?.name ?? "القسم";
  const list = useMemo(() => {
    let l = ITEMS.filter((i) => (query ? (i.title + i.desc + i.fac).includes(query) : catId === "all" || !catId || i.cat === catId));
    if (cond) l = l.filter((i) => i.cond === cond);
    return [...l].sort((a, b) => (sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : b.id - a.id));
  }, [ITEMS, catId, query, cond, sort]);
  return (
    <>
      <Categories active={catId} />
      <div className="wrap sec">
        <div className="sec-h"><h2>{title}</h2><p>{list.length} إعلان</p></div>
        <div className="filters">
          <select value={cond} onChange={(e) => setCond(e.target.value)} aria-label="الحالة"><option value="">كل الحالات</option><option>جديد</option><option>مستعمل</option></select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="الترتيب"><option value="new">الأحدث</option><option value="low">السعر: الأقل</option><option value="high">السعر: الأعلى</option></select>
        </div>
        {list.length ? <div className="pgrid">{list.map((it) => <ProductCard key={it.id} it={it} />)}</div>
          : <div className="empty"><p>ما لقينا حاجة تطابق بحثك.</p><a className="btn-r" href="#/">الرئيسية</a></div>}
      </div>
    </>
  );
}
