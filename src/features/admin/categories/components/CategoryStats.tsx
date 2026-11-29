import { FolderTree } from "lucide-react";

import CategoryStatCard from "./CategoryStatCard";

interface CategoryStatsProps {
  total: number;
  active: number;
  inactive: number;
}

/**
 * Displays category count statistics.
 */
export default function CategoryStats({
  total,
  active,
  inactive,
}: CategoryStatsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <CategoryStatCard
        title="کل دسته‌بندی‌ها"
        value={total}
        icon={<FolderTree size={20} />}
      />

      <CategoryStatCard
        title="دسته‌بندی فعال"
        value={active}
        icon={<FolderTree size={20} />}
      />

      <CategoryStatCard
        title="دسته‌بندی غیرفعال"
        value={inactive}
        icon={<FolderTree size={20} />}
      />
    </div>
  );
}
