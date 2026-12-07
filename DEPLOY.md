# نشر بيناتنا

## 1) تحديث قاعدة البيانات (مرة واحدة)
Supabase ← SQL Editor ← الصق محتوى `supabase/migration-2.sql` ← Run.

## 1-ب) تفعيل النشر بدون حساب (مهم)
Supabase ← Authentication ← Sign In / Providers ← فعّل **Allow anonymous sign-ins**.
من غير التفعيل ده، زر النشر بيعطي خطأ للزائر اللي ما عنده حساب.
نصيحة: فعّل كمان CAPTCHA من Authentication ← Attack Protection عشان تقلل الإعلانات العشوائية. وكل إعلان بيراجعه الأدمن قبل الظهور.

## 2) النشر على GitHub Pages
1. أنشئ مستودع على GitHub (للخطة المجانية لازم يكون Public).
2. ارفع المشروع (من غير `node_modules` و`.env`، الـ `.gitignore` بيتكفل بيها).
3. على GitHub: Settings ← Pages ← Source: **GitHub Actions**.
4. أي push على الفرع `main` ينشر الموقع تلقائياً. الرابط يظهر في Settings ← Pages.

## 3) ضبط Supabase بعد النشر
Authentication ← URL Configuration:
- **Site URL**: رابط موقعك بعد النشر (مثل `https://USER.github.io/REPO/`).
- **Redirect URLs**: أضف نفس الرابط، وكمان `http://localhost:5173/` للتجربة المحلية.

ده مهم عشان روابط تأكيد الحساب واستعادة كلمة السر ترجع للموقع صح.

## 4) قبل ما تفتح للناس
- `src/config.ts` ← `SHOW_DEMO = false` (مضبوطة كده).
- جرّب الموقع من شبكات الاتصالات المختلفة بدون VPN (زين، MTN، سوداني).
- لو ما فتح عندك: ابنِ الموقع بـ `npm run build` وارفع مجلد `dist` على أي استضافة ثابتة (Netlify أو Cloudflare Pages)، بدون ما تحتاج GitHub.
