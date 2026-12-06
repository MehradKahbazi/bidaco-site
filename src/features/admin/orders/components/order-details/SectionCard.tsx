import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

/**
 * Defines the properties of a reusable order details section.
 */
type SectionCardProps = {
  title: string;
  icon: LucideIcon;
  children: ReactNode;
  action?: ReactNode;
};

/**
 * Renders a consistent card layout for order details sections.
 *
 * @param props - Section title, icon, content, and optional action.
 * @returns Styled order details section.
 */
export default function SectionCard({
  title,
  icon: Icon,
  children,
  action,
}: SectionCardProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#eae9e3] bg-white">
      <div className="flex items-center justify-between gap-3 border-b border-[#eae9e3] px-4 py-4 sm:px-5">
        <div className="flex items-center gap-2.5">
          <Icon size={18} className="text-[#78936e]" />
          <h2 className="font-semibold text-[#123f35]">{title}</h2>
        </div>

        {action}
      </div>

      <div className="p-4 sm:p-5">{children}</div>
    </section>
  );
}
