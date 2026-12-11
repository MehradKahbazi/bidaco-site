"use client";

import { LoaderCircle, RefreshCw, X } from "lucide-react";

import CategoryFormHeader from "./components/CategoryFormHeader";
import CategoryGeneralInfo from "./components/CategoryGeneralInfo";
import CategoryMediaSection from "./components/CategoryMediaSection";
import CategorySidebar from "./components/CategorySidebar";

import { useCategoryForm } from "./hooks/useCategoryForm";
import { useCategoryMediaUpload } from "./hooks/useCategoryMediaUpload";

import type { CategoryFormProps } from "./types/category-form.types";

/**
 * Renders the connected category create/edit form.
 *
 * Form state, API requests and media uploads are delegated to hooks.
 *
 * @param props - Category identifier and public media base URL.
 * @returns Category management form.
 */
export default function CategoryForm({
  mediaBaseUrl = "",
  ...formProps
}: CategoryFormProps) {
  const {
    values,
    activeParents,
    loading,
    loadingParents,
    loadFailed,
    retryLoad,
    saving,
    error,
    success,
    isEditing,
    updateField,
    setError,
    handleSubmit,
  } = useCategoryForm(formProps);

  const { uploading, uploadMedia } = useCategoryMediaUpload({
    updateField,
    setError,
  });

  if (loading) {
    return (
      <div className="flex min-h-64 items-center justify-center gap-3 text-sm text-gray-500">
        <LoaderCircle className="animate-spin" size={20} />
        در حال دریافت اطلاعات دسته‌بندی...
      </div>
    );
  }

  if (loadFailed) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center gap-4 rounded-2xl border border-[#eae9e3] bg-white p-6 text-center">
        <p className="text-sm leading-7 text-red-600">
          {error || "دریافت اطلاعات دسته‌بندی با خطا مواجه شد."}
        </p>

        <button
          type="button"
          onClick={retryLoad}
          className="inline-flex items-center gap-2 rounded-xl bg-[#123f35] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#0d332b]"
        >
          <RefreshCw size={16} />
          تلاش مجدد
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <CategoryFormHeader isEditing={isEditing} saving={saving} />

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
          <CategoryGeneralInfo
            values={values}
            activeParents={activeParents}
            loadingParents={loadingParents}
            updateField={updateField}
          />

          <CategoryMediaSection
            values={values}
            updateField={updateField}
            mediaBaseUrl={mediaBaseUrl}
            uploading={uploading}
            uploadMedia={uploadMedia}
          />
        </div>

        <CategorySidebar values={values} updateField={updateField} />
      </div>
    </form>
  );
}
