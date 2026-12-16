"use client";

import { LoaderCircle } from "lucide-react";

import { useAdminPermission } from "@/features/admin/contexts/AdminPermissionsContext";

import ProductFormHeader from "./components/ProductFormHeader";
import ProductGeneralInfo from "./components/ProductGeneralInfo";
import ProductMediaSection from "./components/ProductMediaSection";
import ProductRelationsSection from "./components/ProductRelationsSection";
import ProductSeoSection from "./components/ProductSeoSection";
import ProductSidebar from "./components/ProductSidebar";
import ProductSpecificationsSection from "./components/ProductSpecificationsSection";
import ProductVariantsSection from "./components/ProductVariantsSection";

import { useProductForm } from "./hooks/useProductForm";

import type { ProductFormProps } from "./types/product-form.types";
import ProductFormFeedback from "./components/ProductFormFeedback";

/**
 * Renders the connected product create/edit form.
 *
 * Product state and business logic are delegated to useProductForm.
 * The component composes the individual product form sections.
 *
 * @param props - Optional product identifier for edit mode.
 * @returns Product management form.
 */
export default function ProductForm({ productId }: ProductFormProps) {
  const canReadSeo = useAdminPermission("seo.read");

  const {
    values,
    categories,
    brands,
    activeCategories,
    activeBrands,
    activeWarehouses,
    productAttributes,
    variantAttributes,
    loading,
    saving,
    uploading,
    error,
    success,
    isEditing,
    updateField,
    updateVariant,
    updateVariantStock,
    addVariant,
    removeVariant,
    setDefaultVariant,
    uploadMedia,
    removeMedia,
    setPrimaryMedia,
    updateMediaAlt,
    setError,
    handleSubmit,
  } = useProductForm(productId);

  if (loading) {
    return (
      <div className="flex min-h-64 items-center justify-center gap-3 text-sm text-gray-500">
        <LoaderCircle className="animate-spin" size={20} />
        در حال دریافت اطلاعات محصول...
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <ProductFormHeader
        isEditing={isEditing}
        saving={saving}
        uploading={uploading}
      />

      <ProductFormFeedback
        error={error}
        success={success}
        onDismissError={() => setError("")}
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <ProductGeneralInfo values={values} updateField={updateField} />

          <ProductSpecificationsSection
            attributes={productAttributes}
            specifications={values.specifications}
            onChange={(specifications) =>
              updateField("specifications", specifications)
            }
          />

          <ProductVariantsSection
            variants={values.variants}
            variantAttributes={variantAttributes}
            activeWarehouses={activeWarehouses}
            updateVariant={updateVariant}
            updateVariantStock={updateVariantStock}
            addVariant={addVariant}
            removeVariant={removeVariant}
            setDefaultVariant={setDefaultVariant}
          />

          <ProductMediaSection
            media={values.media}
            uploading={uploading}
            uploadMedia={uploadMedia}
            removeMedia={removeMedia}
            setPrimaryMedia={setPrimaryMedia}
            updateMediaAlt={updateMediaAlt}
          />

          {isEditing && productId && (
            <>
              <ProductRelationsSection productId={Number(productId)} />

              {canReadSeo && (
                <ProductSeoSection productId={Number(productId)} />
              )}
            </>
          )}
        </div>

        <ProductSidebar
          values={values}
          categories={categories}
          brands={brands}
          activeCategories={activeCategories}
          activeBrands={activeBrands}
          updateField={updateField}
          saving={saving}
          uploading={uploading}
        />
      </div>
    </form>
  );
}
