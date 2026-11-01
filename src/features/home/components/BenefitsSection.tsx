import {
  Headphones,
  Leaf,
  ShieldCheck,
  Truck,
  type LucideIcon,
} from "lucide-react";

const benefits: {
  title: string;
  description: string;
  Icon: LucideIcon;
}[] = [
  {
    title: "ارسال سریع",
    description: "در کمترین زمان ممکن",
    Icon: Truck,
  },
  {
    title: "تضمین کیفیت",
    description: "محصولات اورجینال و معتبر",
    Icon: ShieldCheck,
  },
  {
    title: "پشتیبانی واقعی",
    description: "پاسخ‌گویی در همه روزهای هفته",
    Icon: Headphones,
  },
  {
    title: "خرید آسان و امن",
    description: "با درگاه‌های پرداخت معتبر",
    Icon: Leaf,
  },
];

export default function BenefitsSection() {
  return (
    <section
      id="about"
      className="bg-gradient-to-l from-[#edf4e9] via-[#f3f5ed] to-[#edf4e9]"
    >
      <div className="mx-auto grid max-w-[1170px] grid-cols-2 gap-x-3 gap-y-7 px-4 py-6 text-center sm:grid-cols-4 sm:gap-4 sm:px-6 sm:py-5">
        {benefits.map(({ title, description, Icon }) => (
          <div key={title} className="flex flex-col items-center">
            <Icon size={29} strokeWidth={1.8} className="mb-2 text-[#164b3d]" />
            <h3 className="mb-1.5 text-[15px] font-bold">{title}</h3>
            <p className="text-[14px] text-[#7c8981]">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
