import Link from "next/link";
import { Eye, Pencil, Trash2 } from "lucide-react";

import type { AdminProduct } from "../types/product.types";

/**
 * Renders product-level navigation and deletion actions.
 *
 * @param props - Product and deletion callback.
 * @returns Action controls.
 */
export default function ProductActions({
  product,
  onDelete,
}: {
  product: AdminProduct;
  onDelete: () => void;
}) {
  return (
    <div className="flex items-center gap-1">
      <Link
        href={`/products/${product.slug}`}
        target="_blank"
        aria-label="مشاهده محصول"
        title="مشاهده محصول"
        className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-[#123f35]"
      >
        <Eye size={17} />
      </Link>

      <Link
        href={`/admin/products/${product.id}`}
        aria-label="ویرایش محصول"
        title="ویرایش محصول"
        className="rounded-lg p-2 text-gray-400 transition hover:bg-[#edf4e9] hover:text-[#123f35]"
      >
        <Pencil size={17} />
      </Link>

      <button
        type="button"
        onClick={onDelete}
        aria-label="حذف محصول"
        title="حذف محصول"
        className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-600"
      >
        <Trash2 size={17} />
      </button>
    </div>
  );
}
