import { ClipboardList } from "lucide-react";

type ProductSpecificationsProps = {
  description: string;
  specifications: { label: string; value: string }[];
};

export default function ProductSpecifications({
  description,
  specifications,
}: ProductSpecificationsProps) {
  return (
    <section className="space-y-5">
      <div>
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#edf4e9] text-[#123f35]">
            <ClipboardList size={18} />
          </span>
          <h2 className="text-lg font-bold text-[#183c32]">مشخصات محصول</h2>
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-[#eae9e3]">
          {specifications.map((specification, index) => (
            <div
              key={specification.label}
              className={`grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-3 px-4 py-3.5 text-sm leading-6 ${
                index % 2 === 0 ? "bg-white" : "bg-[#f8f8f4]"
              }`}
            >
              <span className="text-[#777970]">{specification.label}</span>
              <span className="font-medium text-[#303b32]">
                {specification.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold text-[#183c32]">درباره محصول</h2>
        <p className="mt-3 text-sm leading-8 text-[#656960]">{description}</p>
      </div>
    </section>
  );
}
