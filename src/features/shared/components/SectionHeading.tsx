import { Leaf } from "lucide-react";

type SectionHeadingProps = {
  title: string;
  description: string;
  leaf?: boolean;
};

export default function SectionHeading({
  title,
  description,
  leaf = false,
}: SectionHeadingProps) {
  return (
    <div className="mb-5 text-right">
      <h2 className="mb-1 flex items-center gap-1.5 text-lg font-extrabold text-[#123f35] sm:text-xl">
        {title}
        {leaf && <Leaf size={17} className="fill-[#347454] text-[#347454]" />}
      </h2>
      <p className="text-[14px] text-[#858d87] sm:text-base">{description}</p>
    </div>
  );
}
