import Categories from "../components/Categories";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import Slider from "../components/Slider";
import { Item, CATS } from "../data";
import { useStore } from "../store";
import { CatIcon } from "../icons";

export default function Home() {
  const { recent, items: ITEMS, getItem } = useStore();
  const newest = [...ITEMS].reverse();
  const trending = [...ITEMS].sort((a, b) => b.views - a.views);
  const none = ITEMS.length === 0;
  const seen = recent.map(getItem).filter(Boolean) as Item[];
  return (
    <>
      <Categories />
      <Hero />
      {none && <section className="wrap sec"><div className="empty"><p>ما في إعلانات لسه. كن أول من ينشر في بيناتنا!</p><a className="btn-r" href="#/add">بيع حاجتك</a></div></section>}
      {!none && <Slider title="وصل حديثًا" link="#/cat/all">{newest.map((it) => <ProductCard key={it.id} it={it} />)}</Slider>}
      <section className="wrap sec">
        <div className="sec-h"><h2>أفضل الأقسام</h2></div>
        <div className="why">
          {CATS.slice(0, 4).map((c) => (
            <a key={c.id} href={"#/cat/" + c.id} className="why-c" style={{ background: `linear-gradient(135deg, ${c.from}, ${c.to})` }}>
              <span><CatIcon id={c.id} size={46} /></span><b>{c.name}</b>
            </a>
          ))}
        </div>
      </section>
      {!none && <Slider title="الأكثر مشاهدة" link="#/cat/all">{trending.map((it) => <ProductCard key={it.id} it={it} />)}</Slider>}
      {seen.length > 0 && <Slider title="شاهدت مؤخرًا">{seen.map((it) => <ProductCard key={it.id} it={it} />)}</Slider>}
      <section className="wrap sec">
        <div className="sec-h"><h2>لماذا بيناتنا؟</h2><p>سوق من الطلاب وإلى الطلاب</p></div>
        <div className="feats">
          <div><b>📍 اتفاق مباشر</b><p>اتفق مع البائع على مكان التسليم المناسب، بدون شحن.</p></div>
          <div><b>✅ إعلانات موافق عليها</b><p>كل إعلان يراجعه فريق الإدارة قبل النشر.</p></div>
          <div><b>💬 تواصل مباشر</b><p>كلّم البائع على واتساب واتفقوا على السعر.</p></div>
        </div>
      </section>
    </>
  );
}
