import { CONTACT_WHATSAPP } from "../config";

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap cols">
        <div><h5>اكتشف بيناتنا</h5><a href="#/about">عن بيناتنا</a><a href="#/add">كيف أبيع؟</a><a href="#/cat/all">كل الإعلانات</a></div>
        <div><h5>خدمة الطلاب</h5><a href="#/help">الأسئلة الشائعة</a>{CONTACT_WHATSAPP && <a href="#/contact">تواصل معنا</a>}<a href="#/help">بلّغ عن إعلان</a></div>
        <div><h5>خدمات بيناتنا</h5><a href="#/points">نصائح السلامة</a><a href="#/terms">الشروط والأحكام</a></div>
      </div>
      <div className="wrap copy">جميع الحقوق محفوظة لبيناتنا © 2026 · التسليم والدفع بين الطالب والبائع مباشرة.</div>
    </footer>
  );
}
