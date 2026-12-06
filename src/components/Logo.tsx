// شعار سوقي: بسطة سوق بمظلة مقوّسة وحرف "س". ألوانه من متغيرات الثيم.
export default function Logo({ size = 46 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <rect x="5" y="15" width="38" height="29" rx="6" fill="var(--primary-500)" />
      <path d="M2 15 8 4h32l6 11Z" fill="var(--gold)" />
      <path d="M8 4h8l-3 11H2ZM24 4h8l1 11H21ZM40 4l6 11h-8Z" fill="#fff" opacity=".55" />
      <path d="M2 15a5.5 5.5 0 0 0 11 0 5.5 5.5 0 0 0 11 0 5.5 5.5 0 0 0 11 0 5.5 5.5 0 0 0 11 0Z" fill="var(--gold)" />
      <text x="24" y="40" textAnchor="middle" fontSize="19" fontWeight="800" fill="#fff" fontFamily="Cairo,Tahoma,sans-serif">س</text>
    </svg>
  );
}
