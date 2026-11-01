import Link from "next/link";
import { LucideIcon, PackageOpen } from "lucide-react";

type EmptyStateProps = {
  title: string;
  description: string;
  icon?: LucideIcon;
  actionLabel?: string;
  actionHref?: string;
};

export default function EmptyState({
  title,
  description,
  icon: Icon = PackageOpen,
  actionLabel = "مشاهده محصولات",
  actionHref = "/products",
}: EmptyStateProps) {
  return (
    <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#dfe6dc] bg-[#fafbf8] px-5 py-12 text-center">
      <div className="mb-5 grid size-20 place-items-center rounded-full bg-[#edf4e9]">
        <Icon size={34} strokeWidth={1.5} className="text-[#78936e]" />
      </div>

      <h3 className="text-lg font-extrabold text-[#123f35]">{title}</h3>

      <p className="mt-3 max-w-sm text-sm leading-7 text-[#858d87]">
        {description}
      </p>

      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-[#123f35] px-6 text-sm font-bold text-white transition hover:bg-[#1b5b45]"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
