import { SHOW_DEMO } from "./config";
// بيانات تجريبية – تُستبدل ببيانات Supabase في المرحلة 4
export type Cat = { id: string; name: string; e: string; from: string; to: string };
export type Item = {
  id: number; title: string; price: number; cat: string; cond: "جديد" | "مستعمل";
  fac: string; seller: string; phone: string; e: string; h: number; n: number; desc: string; views: number;
  images?: string[];
};

export const CATS: Cat[] = [
  { id: "books", name: "كتب ومذكرات", e: "📚", from: "#c1d9cc", to: "#e3efe6" },
  { id: "computers", name: "لابتوبات وكمبيوتر", e: "💻", from: "#e6dcc4", to: "#f3eddc" },
  { id: "phones", name: "هواتف وإلكترونيات", e: "📱", from: "#ffd6bd", to: "#ffeadc" },
  { id: "office", name: "أدوات مكتبية", e: "✏️", from: "#fbbcbf", to: "#ffe0e1" },
  { id: "bags", name: "شنط", e: "🎒", from: "#dedede", to: "#efefef" },
  { id: "clothes", name: "ملابس", e: "👕", from: "#c4c8d9", to: "#e3e5ee" },
  { id: "home", name: "أغراض سكن", e: "🛏️", from: "#d4c1c0", to: "#ebdfde" },
  { id: "services", name: "خدمات", e: "🛠️", from: "#dfc3cc", to: "#f0e1e6" },
];

const BASE_ITEMS: Item[] = [
  { id: 1, title: "كتاب أساسيات البرمجة بلغة C", price: 6000, cat: "books", cond: "مستعمل", fac: "الحاسوب", seller: "أحمد", phone: "249912345601", e: "📘", h: 215, n: 3, views: 120, desc: "الطبعة الأخيرة، نظيف وما فيه كتابة. مناسب للسنة الأولى." },
  { id: 2, title: "لابتوب HP Core i5 رام 8", price: 420000, cat: "computers", cond: "مستعمل", fac: "الهندسة", seller: "مها", phone: "249912345602", e: "💻", h: 200, n: 5, views: 310, desc: "شغال تمام، بطارية ساعتين، معاه شنطة وشاحن أصلي." },
  { id: 3, title: "آلة حاسبة علمية Casio fx-991", price: 18000, cat: "office", cond: "جديد", fac: "العلوم", seller: "عمر", phone: "249912345603", e: "🧮", h: 40, n: 2, views: 95, desc: "جديدة بالكرتونة، مسموحة في الامتحانات." },
  { id: 4, title: "شنطة ظهر للابتوب", price: 25000, cat: "bags", cond: "مستعمل", fac: "الاقتصاد", seller: "مها", phone: "249912345602", e: "🎒", h: 150, n: 3, views: 80, desc: "مقاومة للماء، فيها جيب للابتوب 15 بوصة." },
  { id: 5, title: "مذكرات محاسبة مالية (ملزمة كاملة)", price: 3500, cat: "books", cond: "مستعمل", fac: "الاقتصاد", seller: "سارة", phone: "249912345604", e: "📒", h: 25, n: 2, views: 150, desc: "ملزمة ملخصة بخط واضح، فيها حلول أسئلة سنين فاتت." },
  { id: 6, title: "سماعات بلوتوث", price: 22000, cat: "phones", cond: "جديد", fac: "الآداب", seller: "خالد", phone: "249912345605", e: "🎧", h: 280, n: 4, views: 210, desc: "بطارية تدوم 20 ساعة، لون أسود." },
  { id: 7, title: "جاكيت رياضي مقاس L", price: 15000, cat: "clothes", cond: "مستعمل", fac: "التربية", seller: "عمر", phone: "249912345603", e: "🧥", h: 350, n: 3, views: 60, desc: "لبسته مرتين بس." },
  { id: 8, title: "مروحة طاولة صغيرة", price: 12000, cat: "home", cond: "مستعمل", fac: "الطب", seller: "سارة", phone: "249912345604", e: "🌀", h: 185, n: 2, views: 70, desc: "ثلاث سرعات وشغالة كويس." },
  { id: 9, title: "طباعة وتغليف بحوث التخرج", price: 2000, cat: "services", cond: "جديد", fac: "الحاسوب", seller: "أحمد", phone: "249912345601", e: "🖨️", h: 230, n: 1, views: 190, desc: "السعر للصفحة. التسليم في نفس اليوم." },
  { id: 10, title: "آيفون 11 ذاكرة 64", price: 380000, cat: "phones", cond: "مستعمل", fac: "الطب", seller: "خالد", phone: "249912345605", e: "📱", h: 320, n: 5, views: 400, desc: "بطارية 85٪، بدون كسر، معاه شاحن." },
  { id: 11, title: "كتاب التشريح (Gray's)", price: 30000, cat: "books", cond: "مستعمل", fac: "الطب", seller: "مها", phone: "249912345602", e: "🩺", h: 10, n: 3, views: 175, desc: "حالة ممتازة." },
  { id: 12, title: "طقم أقلام رسم هندسي", price: 9000, cat: "office", cond: "جديد", fac: "الهندسة", seller: "سارة", phone: "249912345604", e: "📐", h: 95, n: 2, views: 55, desc: "طقم كامل في علبته." },
  { id: 13, title: "ماوس وكيبورد لاسلكي", price: 16000, cat: "computers", cond: "جديد", fac: "الحاسوب", seller: "أحمد", phone: "249912345601", e: "⌨️", h: 170, n: 3, views: 130, desc: "يشتغل بالبطارية، مع استقبال USB." },
  { id: 14, title: "دروس خصوصية رياضيات 1", price: 5000, cat: "services", cond: "جديد", fac: "العلوم", seller: "خالد", phone: "249912345605", e: "➗", h: 60, n: 1, views: 140, desc: "السعر للساعة، في المكتبة أو أونلاين." },
  { id: 15, title: "مرتبة إسفنج فردية", price: 35000, cat: "home", cond: "مستعمل", fac: "التربية", seller: "عمر", phone: "249912345603", e: "🛏️", h: 260, n: 2, views: 45, desc: "نضيفة، لسه جديدة تقريباً." },
  { id: 16, title: "فستان تخرج مقاس M", price: 40000, cat: "clothes", cond: "مستعمل", fac: "الآداب", seller: "سارة", phone: "249912345604", e: "👗", h: 300, n: 3, views: 100, desc: "لبسته مرة واحدة." },
];

// ITEMS = البيانات التجريبية + الإعلانات التي وافقت عليها الإدارة (تُحدَّث من store.tsx)
export let ITEMS: Item[] = SHOW_DEMO ? BASE_ITEMS : [];
export function setMarket(extra: Item[]) { ITEMS = [...(SHOW_DEMO ? BASE_ITEMS : []), ...extra]; }

export const money = (n: number) => n.toLocaleString("en-US") + " ج.س";
export const getItem = (id: number | string) => ITEMS.find((i) => i.id === Number(id));
export const getCat = (id: string) => CATS.find((c) => c.id === id);
