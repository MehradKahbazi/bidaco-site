import {
  formatAdminPrice,
  getPrimaryProductVariant,
  getProductAvailableStock,
  getProductCategoryName,
  getProductImagePath,
} from "../types/product.types";
import type { AdminProduct } from "../types/product.types";

import { formatDate } from "../utils/product.utils";

import ProductActions from "./ProductActions";
import ProductStatusBadge from "./ProductStatusBadge";
import ProductStockLabel from "./ProductStockLabel";
import ProductThumbnail from "./ProductThumbnail";

interface ProductsDesktopTableProps {
  products: AdminProduct[];
  onDelete: (product: AdminProduct) => void;
}

/**
 * Renders the desktop product table.
 *
 * @param props - Products and delete handler.
 * @returns Desktop products table.
 */
export default function ProductsDesktopTable({
  products,
  onDelete,
}: ProductsDesktopTableProps) {
  return (
    <div className="hidden overflow-x-auto rounded-2xl border border-[#eae9e3] bg-white md:block">
      <table className="w-full min-w-[850px] text-right text-sm">
        <thead className="border-b border-[#eae9e3] bg-[#fafaf7] text-xs text-gray-500">
          <tr>
            <th className="px-5 py-4 font-semibold">محصول</th>
            <th className="px-5 py-4 font-semibold">شناسه / SKU</th>
            <th className="px-5 py-4 font-semibold">دسته‌بندی</th>
            <th className="px-5 py-4 font-semibold">قیمت</th>
            <th className="px-5 py-4 font-semibold">موجودی</th>
            <th className="px-5 py-4 font-semibold">وضعیت</th>
            <th className="px-5 py-4 font-semibold">عملیات</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-[#eae9e3]">
          {products.map((product) => {
            const variant = getPrimaryProductVariant(product);
            const stock = getProductAvailableStock(product);
            const imagePath = getProductImagePath(product);

            return (
              <tr key={product.id} className="transition hover:bg-[#fafaf7]">
                <td className="px-5 py-4">
                  <div className="flex min-w-[220px] items-center gap-3">
                    <ProductThumbnail path={imagePath} alt={product.name} />

                    <div className="min-w-0">
                      <p className="truncate font-semibold text-[#123f35]">
                        {product.name}
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        {formatDate(product.createdAt)}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-5 py-4">
                  <div className="space-y-1">
                    <p className="font-medium text-gray-700">#{product.id}</p>
                    <p className="text-xs text-gray-400">
                      {variant?.sku || "—"}
                    </p>
                  </div>
                </td>

                <td className="px-5 py-4 text-gray-600">
                  {getProductCategoryName(product)}
                </td>

                <td className="px-5 py-4 font-semibold text-[#123f35]">
                  {formatAdminPrice(variant?.price)}
                </td>

                <td className="px-5 py-4">
                  <ProductStockLabel stock={stock} />
                </td>

                <td className="px-5 py-4">
                  <ProductStatusBadge status={product.status} />
                </td>

                <td className="px-5 py-4">
                  <ProductActions
                    product={product}
                    onDelete={() => onDelete(product)}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
