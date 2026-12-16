"use client";

import { useState } from "react";
import { LoaderCircle, Plus, Pencil, Trash2, X, Check } from "lucide-react";

import useAdminProductRelations from "../../hooks/useAdminProductRelations";

import ProductRelationProductSelector from "./ProductRelationProductSelector";

import type { ProductRelationType } from "../../api/product-relations.api";
import type { AdminProduct } from "../../types/product.types";
import { useAdminPermission } from "@/features/admin/contexts/AdminPermissionsContext";

/**
 * Persian labels for supported product relationship types.
 */
const RELATION_TYPE_LABELS: Record<ProductRelationType, string> = {
  RELATED: "محصولات مرتبط",
  SIMILAR: "محصولات مشابه",
  COMPLEMENTARY: "محصولات مکمل",
  FREQUENTLY_BOUGHT_TOGETHER: "معمولاً با هم خریداری می‌شوند",
};

/**
 * Available relationship types for selection.
 */
const RELATION_TYPES = Object.entries(RELATION_TYPE_LABELS) as [
  ProductRelationType,
  string,
][];

/**
 * Manages outgoing relationships for an existing product.
 *
 * Users with products.read can inspect existing relationships.
 * Creating, updating and deleting relationships requires products.update.
 *
 * @param productId - Source product identifier.
 * @returns Product relationship management section.
 */
export default function ProductRelationsSection({
  productId,
}: {
  productId: number;
}) {
  const canManageRelations = useAdminPermission("products.update");

  const {
    relations,
    isLoading,
    isMutating,
    error,
    notice,
    createRelation,
    updateRelation,
    deleteRelation,
    dismissError,
    dismissNotice,
  } = useAdminProductRelations(productId);

  const [selectedProduct, setSelectedProduct] = useState<AdminProduct | null>(
    null,
  );

  const [type, setType] = useState<ProductRelationType>("RELATED");
  const [sortOrder, setSortOrder] = useState("0");

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingType, setEditingType] =
    useState<ProductRelationType>("RELATED");
  const [editingSortOrder, setEditingSortOrder] = useState("0");

  const isSelfRelation = selectedProduct?.id === productId;

  /**
   * Creates a relationship with the selected target product.
   */
  async function handleCreate() {
    if (!canManageRelations || !selectedProduct || isSelfRelation) {
      return;
    }

    const order = Number(sortOrder);

    if (!Number.isSafeInteger(order) || order < 0) {
      return;
    }

    const result = await createRelation({
      relatedProductId: selectedProduct.id,
      type,
      sortOrder: order,
    });

    if (result) {
      setSelectedProduct(null);
      setSortOrder("0");
      setType("RELATED");
    }
  }

  /**
   * Starts editing one existing relationship.
   *
   * @param relationId - Relationship identifier.
   * @param currentType - Current relationship type.
   * @param currentSortOrder - Current display order.
   */
  function startEditing(
    relationId: number,
    currentType: ProductRelationType,
    currentSortOrder: number,
  ) {
    if (!canManageRelations) {
      return;
    }

    setEditingId(relationId);
    setEditingType(currentType);
    setEditingSortOrder(String(currentSortOrder));
  }

  /**
   * Saves changes to the selected relationship.
   */
  async function handleUpdate() {
    if (!canManageRelations || editingId === null) {
      return;
    }

    const order = Number(editingSortOrder);

    if (!Number.isSafeInteger(order) || order < 0) {
      return;
    }

    const result = await updateRelation(editingId, {
      type: editingType,
      sortOrder: order,
    });

    if (result) {
      setEditingId(null);
    }
  }

  /**
   * Deletes a relationship after user confirmation.
   *
   * @param relationId - Relationship identifier.
   */
  async function handleDelete(relationId: number) {
    if (!canManageRelations) {
      return;
    }

    const confirmed = window.confirm(
      "آیا از حذف این رابطه محصول اطمینان داری؟",
    );

    if (!confirmed) {
      return;
    }

    await deleteRelation(relationId);
  }

  return (
    <section className="space-y-5 rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
      <div>
        <h2 className="text-base font-bold text-[#123f35]">محصولات مرتبط</h2>

        <p className="mt-1 text-sm leading-6 text-gray-500">
          ارتباط این محصول با محصولات مشابه، مکمل و سایر محصولات را مدیریت کن.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-3 text-sm leading-6 text-red-700"
        >
          <span>{error}</span>

          <button type="button" onClick={dismissError}>
            <X size={17} />
          </button>
        </div>
      )}

      {notice && (
        <div
          role="status"
          className="flex items-start justify-between gap-3 rounded-xl border border-[#dce8d6] bg-[#edf4e9] p-3 text-sm text-[#315b3d]"
        >
          <span>{notice}</span>

          <button type="button" onClick={dismissNotice}>
            <X size={17} />
          </button>
        </div>
      )}

      {canManageRelations && (
        <div className="grid grid-cols-1 gap-3 rounded-xl bg-gray-50 p-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium text-gray-700">
              انتخاب محصول مقصد
            </label>

            <ProductRelationProductSelector
              value={selectedProduct}
              onChange={setSelectedProduct}
              excludeProductId={productId}
              disabled={isMutating}
            />

            {isSelfRelation && (
              <p className="mt-2 text-xs text-red-600">
                نمی‌توانی خود محصول را به‌عنوان محصول مرتبط انتخاب کنی.
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="relation-type"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              نوع رابطه
            </label>

            <select
              id="relation-type"
              value={type}
              disabled={isMutating}
              onChange={(event) =>
                setType(event.target.value as ProductRelationType)
              }
              className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-[#123f35] disabled:opacity-50"
            >
              {RELATION_TYPES.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="relation-sort-order"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              ترتیب نمایش
            </label>

            <input
              id="relation-sort-order"
              type="number"
              min="0"
              value={sortOrder}
              disabled={isMutating}
              onChange={(event) => setSortOrder(event.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-[#123f35] disabled:opacity-50"
            />
          </div>

          <div className="md:col-span-2">
            <button
              type="button"
              onClick={handleCreate}
              disabled={isMutating || !selectedProduct || isSelfRelation}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#123f35] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#1b5547] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isMutating ? (
                <LoaderCircle size={17} className="animate-spin" />
              ) : (
                <Plus size={17} />
              )}
              افزودن رابطه محصول
            </button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-800">روابط ثبت‌شده</h3>

          <span className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">
            {relations.length} رابطه
          </span>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center gap-2 py-8 text-sm text-gray-500">
            <LoaderCircle size={18} className="animate-spin" />
            در حال دریافت روابط...
          </div>
        ) : relations.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-200 px-4 py-8 text-center text-sm text-gray-500">
            هنوز رابطه‌ای برای این محصول ثبت نشده است.
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {relations.map((relation) => (
              <div
                key={relation.id}
                className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-gray-800">
                    {relation.relatedProduct?.name ?? "محصول حذف‌شده یا نامشخص"}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    شناسه: {relation.relatedProduct?.id ?? "-"}
                    {" · "}
                    {relation.relatedProduct?.slug ?? "-"}
                  </p>

                  {relation.relatedProduct?.status !== "ACTIVE" && (
                    <p className="mt-1 text-xs text-amber-600">
                      محصول مقصد فعال نیست.
                    </p>
                  )}

                  {canManageRelations && editingId === relation.id ? (
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <select
                        value={editingType}
                        onChange={(event) =>
                          setEditingType(
                            event.target.value as ProductRelationType,
                          )
                        }
                        className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm"
                      >
                        {RELATION_TYPES.map(([value, label]) => (
                          <option key={value} value={value}>
                            {label}
                          </option>
                        ))}
                      </select>

                      <input
                        type="number"
                        min="0"
                        value={editingSortOrder}
                        onChange={(event) =>
                          setEditingSortOrder(event.target.value)
                        }
                        aria-label="ترتیب نمایش"
                        className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm"
                      />
                    </div>
                  ) : (
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-[#edf4e9] px-2 py-1 text-xs text-[#315b3d]">
                        {RELATION_TYPE_LABELS[relation.type]}
                      </span>

                      <span className="text-xs text-gray-400">
                        ترتیب: {relation.sortOrder}
                      </span>
                    </div>
                  )}
                </div>

                {canManageRelations && (
                  <div className="flex shrink-0 items-center gap-2">
                    {editingId === relation.id ? (
                      <>
                        <button
                          type="button"
                          onClick={handleUpdate}
                          disabled={isMutating}
                          aria-label="ذخیره تغییرات"
                          className="rounded-lg bg-[#edf4e9] p-2 text-[#315b3d] disabled:opacity-50"
                        >
                          {isMutating ? (
                            <LoaderCircle size={17} className="animate-spin" />
                          ) : (
                            <Check size={17} />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          disabled={isMutating}
                          aria-label="لغو ویرایش"
                          className="rounded-lg bg-gray-100 p-2 text-gray-600"
                        >
                          <X size={17} />
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            startEditing(
                              relation.id,
                              relation.type,
                              relation.sortOrder,
                            )
                          }
                          disabled={isMutating}
                          aria-label="ویرایش رابطه"
                          className="rounded-lg bg-gray-100 p-2 text-gray-600 transition hover:bg-gray-200"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(relation.id)}
                          disabled={isMutating}
                          aria-label="حذف رابطه"
                          className="rounded-lg bg-red-50 p-2 text-red-600 transition hover:bg-red-100"
                        >
                          <Trash2 size={17} />
                        </button>
                      </>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
