import icon from "../assets/baynatna-icon.svg";

// شعار بيناتنا: شنطة تسوق برتقالية بحرف B وخطوط سرعة ولمعة.
export default function Logo({ size = 50 }: { size?: number }) {
  return <img src={icon} width={size} height={Math.round(size * 0.915)} alt="" aria-hidden="true" />;
}
