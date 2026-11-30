import ProductGallery from "../ProductGallery";
import ProductInfo from "../ProductInfo";
import ProductPurchase from "../ProductPurchase";
import ProductSpecifications from "../ProductSpecifications";
import RelatedProducts from "../RelatedProducts";

import type { StorefrontProductDetail } from "../../types/product-detail.types";

import {
  prepareProductImages,
  prepareProductSpecifications,
} from "../../utils/product-detail.utils";

/**
 * Props accepted by the product detail view.
 */
type ProductDetailViewProps = {
  /** Complete product information returned by the API. */
  product: StorefrontProductDetail;
};

/**
 * Renders the complete product detail layout.
 *
 * @param props Product information.
 * @returns Product detail page content.
 */
export default function ProductDetailView({ product }: ProductDetailViewProps) {
  const productImages = prepareProductImages(product);
  const specifications = prepareProductSpecifications(product);

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#fffefb] pb-36 text-[#303b32] md:pb-12"
    >
      <div className="mx-auto max-w-[1170px] px-4 py-5 sm:px-6 sm:py-8 lg:py-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:gap-12">
          <ProductGallery title={product.name} images={productImages} />

          <div className="min-w-0">
            <ProductInfo
              title={product.name}
              subtitle={product.shortDescription ?? ""}
              sku={product.sku ?? "—"}
              category={product.category?.name ?? "بدون دسته‌بندی"}
              categoryHref={
                product.category
                  ? `/category/${product.category.slug}`
                  : "/categories"
              }
              available={product.inStock}
            />

            <div className="mt-6">
              <ProductPurchase
                price={Number(product.price ?? 0)}
                oldPrice={
                  product.comparePrice
                    ? Number(product.comparePrice)
                    : undefined
                }
                variants={product.variants}
                available={product.inStock}
              />
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#eae9e3] pt-8 sm:mt-14 sm:pt-10">
          <div className="max-w-3xl">
            <ProductSpecifications
              description={
                product.description ?? product.shortDescription ?? ""
              }
              specifications={specifications}
            />
          </div>
        </div>

        <div className="mt-10 border-t border-[#eae9e3] pt-8 sm:mt-14 sm:pt-10">
          <RelatedProducts products={product.relatedProducts} />
        </div>
      </div>
    </main>
  );
}
