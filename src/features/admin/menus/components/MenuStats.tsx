import { Eye, EyeOff, Menu } from "lucide-react";

/**
 * Defines the menu statistics displayed above the item list.
 */
type MenuStatsProps = {
  total: number;
  active: number;
  inactive: number;
};

/**
 * Displays summary statistics for the selected menu location.
 */
export default function MenuStats({ total, active, inactive }: MenuStatsProps) {
  const stats = [
    { title: "تعداد آیتم‌ها", value: total, icon: <Menu size={20} /> },
    { title: "آیتم‌های فعال", value: active, icon: <Eye size={20} /> },
    { title: "آیتم‌های غیرفعال", value: inactive, icon: <EyeOff size={20} /> },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="rounded-2xl border border-[#eae9e3] bg-white p-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">{stat.title}</span>
            <span className="rounded-xl bg-[#edf4e9] p-2 text-[#52744d]">
              {stat.icon}
            </span>
          </div>
          <p className="mt-3 text-2xl font-bold text-[#123f35]">
            {stat.value.toLocaleString("fa-IR")}
          </p>
        </div>
      ))}
    </div>
  );
}
