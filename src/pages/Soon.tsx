const TEXT: Record<string, [string, string]> = {
  add: ["بيع حاجتك", "نموذج رفع الإعلان (حتى 5 صور، السعر، رقمك) يجي في المرحلة 2."],
  login: ["الدخول", "سجّل دخولك من صفحة الدخول."],
};
export default function Soon({ id }: { id: string }) {
  const [t, m] = TEXT[id] ?? ["قريباً", "هذه الصفحة تجي في مرحلة لاحقة."];
  return <div className="wrap sec"><div className="sec-h"><h2>{t}</h2></div><div className="empty"><p>{m}</p><a className="btn-r" href="#/">الرئيسية</a></div></div>;
}
