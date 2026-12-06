export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap news">
        <div><h4>كن أول من يعرف عن أحدث الحاجات</h4><p>اشترك للحصول على أحدث الإعلانات في جامعتك</p></div>
        <form onSubmit={(e) => e.preventDefault()}><input placeholder="رقم الواتساب" aria-label="رقم الواتساب" /><button>اشترك</button></form>
      </div>
      <div className="wrap cols">
        <div><h5>اكتشف سوقي</h5><a href="#/about">عن سوقي</a><a href="#/add">كيف أبيع؟</a><a href="#/cat/all">كل الإعلانات</a></div>
        <div><h5>خدمة الطلاب</h5><a href="#/help">الأسئلة الشائعة</a><a href="#/contact">تواصل معنا</a><a href="#/help">بلّغ عن إعلان</a></div>
        <div><h5>خدمات سوقي</h5><a href="#/points">نقاط التسليم</a><a href="#/featured">إعلان مميز</a><a href="#/terms">الشروط والأحكام</a></div>
      </div>
      <div className="wrap copy">جميع الحقوق محفوظة لسوقي © 2026 · التسليم والدفع بين الطالب والبائع مباشرة.</div>
    </footer>
  );
}
