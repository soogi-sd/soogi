// اسم "بيناتنا" بالخط الكوفي الهندسي المرسوم لشعار الموقع، والتشكيل بالبرتقالي.
export default function KufiName({ height = 40, ink = "#1c2530", mark = "#ff6a00" }: { height?: number; ink?: string; mark?: string }) {
  const dots: [number, number][] = [[0, 26], [-42, 26], [-26, 26], [-68, -46], [-148, -46], [-132, -46], [-174, -46]];
  return (
    <svg viewBox="-216 -84 224 122" height={height} width={Math.round((height * 224) / 122)} role="img" aria-label="بيناتنا" style={{ display: "block" }}>
      <path d="M0 0H-102M-140 0H-208M0 0V-28M-34 0V-28M-68 0V-28M-102 0V-64M-140 0V-28M-174 0V-28M-208 0V-64"
        stroke={ink} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {dots.map(([x, y]) => <circle key={x + "_" + y} cx={x} cy={y} r="7" fill={ink} />)}
      <g stroke={mark} strokeWidth="6" strokeLinecap="round" fill="none">
        <path d="M-10 -46L10 -55" /><path d="M-78 -64L-58 -73" /><path d="M-184 -64L-164 -73" />
        <circle cx="-34" cy="-52" r="6.5" strokeWidth="5" /><circle cx="-140" cy="-68" r="6.5" strokeWidth="5" />
      </g>
    </svg>
  );
}
