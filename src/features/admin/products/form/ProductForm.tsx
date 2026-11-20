"use client";

import ProductFormHeader from "./components/ProductFormHeader";
import ProductGeneralInfo from "./components/ProductGeneralInfo";
import ProductMediaSection from "./components/ProductMediaSection";
import ProductSidebar from "./components/ProductSidebar";
import ProductVariantsSection from "./components/ProductVariantsSection";

import { useProductForm } from "./hooks/useProductForm";

import type { ProductFormProps } from "./types/product-form.types";

import { LoaderCircle, X } from "lucide-react";

/**
 * Renders the connected product create/edit form.
 *
 * Product state and business logic are delegated to useProductForm.
 * The component is responsible for composing the individual form sections.
 *
 * @param props - Optional product identifier for edit mode.
 * @returns Product management form.
 */
export default function ProductForm({ productId }: ProductFormProps) {
  const {
    values,
    activeCategories,
    activeBrands,
    activeWarehouses,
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

      {error && (
        <div
          role="alert"
          className="flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-7 text-red-700"
        >
          <span>{error}</span>

          <button
            type="button"
            onClick={() => setError("")}
            aria-label="بستن پیام"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {success && (
        <div
          role="status"
          className="rounded-xl border border-[#dce8d6] bg-[#edf4e9] p-4 text-sm text-[#315b3d]"
        >
          {success}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <ProductGeneralInfo values={values} updateField={updateField} />

          <ProductVariantsSection
            variants={values.variants}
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
        </div>

        <ProductSidebar
          values={values}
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
