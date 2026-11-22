import { AlertTriangle, Package, RefreshCw } from "lucide-react";

import type { AdminProduct } from "../types/product.types";

import ProductMobileCard from "./ProductMobileCard";
import ProductsDesktopTable from "./ProductsDesktopTable";

interface ProductsListProps {
  products: AdminProduct[];
  isLoading: boolean;
  error: string | null;
  hasFilters: boolean;
  onRetry: () => void;
  onDelete: (product: AdminProduct) => void;
}

/**
 * Renders product listing states and responsive product views.
 *
 * @param props - Product data, listing state, and event handlers.
 * @returns Responsive products list or its current state.
 */
export default function ProductsList({
  products,
  isLoading,
  error,
  hasFilters,
  onRetry,
  onDelete,
}: ProductsListProps) {
  if (isLoading) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-2xl border border-[#eae9e3] bg-white">
        <RefreshCw size={24} className="animate-spin text-[#78936e]" />
        <p className="text-sm text-gray-500">در حال دریافت محصولات...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-2xl border border-red-100 bg-white p-6 text-center">
        <AlertTriangle size={28} className="text-red-500" />
        <p className="text-sm font-semibold text-gray-700">
          دریافت محصولات با خطا مواجه شد
        </p>
        <p className="max-w-md text-xs leading-6 text-gray-500">{error}</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-2 inline-flex items-center gap-2 rounded-xl bg-[#123f35] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1c5144]"
        >
          <RefreshCw size={15} />
          تلاش مجدد
        </button>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-2xl border border-[#eae9e3] bg-white p-6 text-center">
        <Package size={32} className="text-[#78936e]" />
        <p className="font-semibold text-[#123f35]">
          {hasFilters
            ? "محصولی با این مشخصات پیدا نشد"
            : "هنوز محصولی ثبت نشده است"}
        </p>
        <p className="text-xs text-gray-500">
          {hasFilters
            ? "فیلترهای جستجو را تغییر دهید و دوباره امتحان کنید."
            : "پس از افزودن محصول، فهرست آن را در این قسمت می‌بینید."}
        </p>
      </div>
    );
  }

  return (
    <>
      <ProductsDesktopTable products={products} onDelete={onDelete} />

      <div className="space-y-3 md:hidden">
        {products.map((product) => (
          <ProductMobileCard
            key={product.id}
            product={product}
            onDelete={() => onDelete(product)}
          />
        ))}
      </div>
    </>
  );
}
