import { FormEvent, useState } from "react";
import { useAuth } from "../auth";
import { go } from "../router";

export default function Login() {
  const { user, signIn, signUp, signOut, name, recovering, resetPassword, updatePassword } = useAuth();
  const [mode, setMode] = useState<"in" | "up" | "forgot">("in");
  const [f, setF] = useState({ name: "", email: "", pass: "" });
  const [err, setErr] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);

  if (recovering) return (
    <div className="wrap sec narrow">
      <form className="form adm-login" noValidate onSubmit={async (e) => {
        e.preventDefault(); setErr("");
        if (f.pass.length < 6) return setErr("كلمة السر 6 أحرف على الأقل.");
        setBusy(true); const r = await updatePassword(f.pass); setBusy(false);
        if (r) setErr(r); else go("my");
      }}>
        <h2>كلمة سر جديدة</h2>
        <div className="fld"><label htmlFor="np">اكتب كلمة السر الجديدة</label><input id="np" type="password" dir="ltr" value={f.pass} onChange={(e) => setF({ ...f, pass: e.target.value })} autoComplete="new-password" /></div>
        {err && <span className="err" role="alert">{err}</span>}
        <button className="btn-r big" type="submit" disabled={busy}>{busy ? "لحظة..." : "حفظ"}</button>
      </form>
    </div>
  );

  if (user && !user.is_anonymous) return (
    <div className="wrap sec narrow"><div className="form adm-login">
      <h2>مرحباً {name}</h2><p className="muted">{user.email}</p>
      <a className="btn-r big" href="#/my">إعلاناتي</a>
      <button className="btn-o" onClick={() => signOut()}>تسجيل الخروج</button>
    </div></div>
  );

  async function submit(e: FormEvent) {
    e.preventDefault(); setErr(""); setInfo("");
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setErr("اكتب بريد صحيح.");
    if (mode === "forgot") {
      setBusy(true); const r = await resetPassword(f.email.trim()); setBusy(false);
      return r ? setErr(r) : setInfo("لو البريد مسجّل عندنا وصلته رسالة فيها رابط. افتحها من نفس المتصفح.");
    }
    if (f.pass.length < 6) return setErr("كلمة السر 6 أحرف على الأقل.");
    if (mode === "up" && f.name.trim().length < 2) return setErr("اكتب اسمك.");
    setBusy(true);
    const r = mode === "in" ? await signIn(f.email.trim(), f.pass) : await signUp(f.email.trim(), f.pass, f.name.trim());
    setBusy(false);
    if (r === "CONFIRM") return setInfo("أرسلنا رسالة تأكيد لبريدك. افتحها ثم ارجع وسجّل دخولك.");
    if (r) return setErr(r);
    go("my");
  }
  return (
    <div className="wrap sec narrow">
      <form className="form adm-login" onSubmit={submit} noValidate>
        {mode === "forgot" ? <h2>استعادة كلمة السر</h2> : (
          <div className="seg">
            <button type="button" className={mode === "in" ? "on" : ""} onClick={() => setMode("in")}>دخول</button>
            <button type="button" className={mode === "up" ? "on" : ""} onClick={() => setMode("up")}>حساب جديد</button>
          </div>
        )}
        {mode === "up" && <div className="fld"><label htmlFor="n">اسمك</label><input id="n" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} maxLength={40} /></div>}
        <div className="fld"><label htmlFor="e">البريد الإلكتروني</label><input id="e" type="email" dir="ltr" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} autoComplete="email" /></div>
        {mode !== "forgot" && <div className="fld"><label htmlFor="pw">كلمة السر</label><input id="pw" type="password" dir="ltr" value={f.pass} onChange={(e) => setF({ ...f, pass: e.target.value })} autoComplete={mode === "in" ? "current-password" : "new-password"} /></div>}
        {err && <span className="err" role="alert">{err}</span>}
        {info && <div className="note ok">{info}</div>}
        <button className="btn-r big" type="submit" disabled={busy}>{busy ? "لحظة..." : mode === "in" ? "دخول" : mode === "up" ? "إنشاء الحساب" : "أرسل رابط الاستعادة"}</button>
        {mode === "in" && <button type="button" className="lnk-r linkbtn" onClick={() => { setMode("forgot"); setErr(""); setInfo(""); }}>نسيت كلمة السر؟</button>}
        {mode === "forgot" && <button type="button" className="lnk-r linkbtn" onClick={() => { setMode("in"); setErr(""); setInfo(""); }}>رجوع للدخول</button>}
      </form>
    </div>
  );
}
