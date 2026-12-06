import { CONTACT_WHATSAPP, MEET_POINTS } from "../config";

export function Contact() {
  return (
    <div className="wrap sec narrow doc">
      <div className="sec-h"><h2>تواصل معنا</h2></div>
      <p>عندك سؤال، أو اقتراح، أو مشكلة في حسابك أو إعلانك؟ راسلنا.</p>
      {CONTACT_WHATSAPP
        ? <a className="btn-g" target="_blank" rel="noopener noreferrer" href={"https://wa.me/" + CONTACT_WHATSAPP}>راسلنا واتساب</a>
        : <p className="muted">للإبلاغ عن إعلان استخدم زر "بلّغ عن هذا الإعلان" داخل صفحة الإعلان.</p>}
    </div>
  );
}

export function Points() {
  return (
    <div className="wrap sec narrow doc">
      <div className="sec-h"><h2>نقاط التسليم</h2></div>
      <p>الأفضل تقابل البائع أو المشتري في مكان عام ومزدحم داخل الجامعة، ونقترح:</p>
      <ul>{MEET_POINTS.map((p) => <li key={p}>{p}</li>)}</ul>
      <h3>قبل ما تستلم</h3>
      <ul>
        <li>افحص الحاجة وجرّبها قبل الدفع.</li>
        <li>لا تحوّل مبلغاً مقدماً لشخص ما تعرفه.</li>
        <li>قابله في النهار، ولو تقدر خلّي معاك زميل.</li>
      </ul>
    </div>
  );
}

export function Featured() {
  return (
    <div className="wrap sec narrow doc">
      <div className="sec-h"><h2>الإعلان المميز</h2></div>
      <p>قريباً: تقدر تخلي إعلانك يظهر في أول الصفحة وعليه شارة "مميز" عشان يوصل لناس أكتر وتبيع أسرع.</p>
      {CONTACT_WHATSAPP && <a className="btn-g" target="_blank" rel="noopener noreferrer" href={"https://wa.me/" + CONTACT_WHATSAPP + "?text=" + encodeURIComponent("السلام عليكم، عايز أسأل عن الإعلان المميز في سوقي")}>اسألنا عنه واتساب</a>}
    </div>
  );
}
