import type { AdminProduct } from "../types/product.types";

import {
  formatAdminPrice,
  getPrimaryProductVariant,
  getProductAvailableStock,
  getProductCategoryName,
  getProductImagePath,
} from "../types/product.types";

import ProductThumbnail from "./ProductThumbnail";
import ProductStatusBadge from "./ProductStatusBadge";
import ProductStockLabel from "./ProductStockLabel";
import ProductActions from "./ProductActions";

/**
 * Renders a product card for narrow screens.
 *
 * Product information, inventory, category, pricing, and image are derived
 * from the product model and its primary variant.
 *
 * @param props - Product and deletion callback.
 * @returns Responsive product card.
 */
export default function ProductMobileCard({
  product,
  onDelete,
}: {
  product: AdminProduct;
  onDelete: () => void;
}) {
  const variant = getPrimaryProductVariant(product);
  const stock = getProductAvailableStock(product);
  const imagePath = getProductImagePath(product);

  return (
    <article className="p-4">
      <div className="flex min-w-0 gap-3">
        <ProductThumbnail path={imagePath} alt={product.name} />

        <div className="min-w-0 flex-1">
          <h3 className="break-words text-sm font-bold leading-6 text-[#123f35]">
            {product.name}
          </h3>

          <p className="mt-1 text-xs text-gray-400">
            {product.id.toLocaleString("fa-IR")} · {variant?.sku ?? "—"}
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-2">
            <ProductStatusBadge status={product.status} />
            <ProductStockLabel stock={stock} />
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#f0f0eb] pt-3">
        <div className="min-w-0">
          <p className="text-xs text-gray-400">
            {getProductCategoryName(product)}
          </p>

          <p className="mt-1 text-sm font-bold text-[#123f35]">
            {formatAdminPrice(variant?.price)} تومان
          </p>
        </div>

        <ProductActions product={product} onDelete={onDelete} />
      </div>
    </article>
  );
}
