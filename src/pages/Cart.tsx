import { Pic } from "../components/ProductCard";
import { Item, money } from "../data";
import { useStore } from "../store";

export default function Cart() {
  const { cart, toggleCart, getItem } = useStore();
  const items = cart.map(getItem).filter(Boolean) as Item[];
  if (!items.length) return <div className="wrap sec"><div className="sec-h"><h2>سلتي</h2></div><div className="empty"><p>سلتك فاضية.</p><a className="btn-r" href="#/">تصفح الإعلانات</a></div></div>;
  const by: Record<string, { name: string; list: Item[] }> = {};
  items.forEach((i) => ((by[i.phone] ||= { name: i.seller, list: [] }).list.push(i)));
  const total = items.reduce((s, i) => s + i.price, 0);
  return (
    <div className="wrap sec">
      <div className="sec-h"><h2>سلتي</h2><p>{items.length} حاجة</p></div>
      <div className="note">الدفع والتسليم بينك وبين البائع مباشرة، والاتفاق على مكان التسليم بينكما. الطلب يوصله عبر واتساب.</div>
      {Object.entries(by).map(([phone, g]) => {
        const txt = encodeURIComponent("السلام عليكم، حابب أشتري من بيناتنا:\n" + g.list.map((i) => `- ${i.title} (${money(i.price)})`).join("\n") + `\nالمجموع: ${money(g.list.reduce((s, i) => s + i.price, 0))}`);
        return (
          <div className="seller" key={phone}>
            <h3>من {g.name}</h3>
            {g.list.map((i) => (
              <div className="crow" key={i.id}>
                <a href={"#/item/" + i.id}><Pic it={i} /></a>
                <div><a href={"#/item/" + i.id}><b>{i.title}</b></a><div className="pprice">{money(i.price)}</div></div>
                <button className="rm" onClick={() => toggleCart(i.id)}>حذف</button>
              </div>
            ))}
            <a className="btn-g" target="_blank" rel="noopener noreferrer" href={`https://wa.me/${phone}?text=${txt}`}>أرسل الطلب إلى {g.name} عبر واتساب</a>
          </div>
        );
      })}
      <div className="total">المجموع: <b>{money(total)}</b></div>
    </div>
  );
}
