import { AlertTriangle, CheckCircle2 } from "lucide-react";

import type {
  InventoryReconciliationRecord,
  InventoryReconciliationStatus,
} from "../../types/inventory-reconciliation.types";

import {
  formatReconciliationQuantity,
  getReconciliationStatusClassName,
  RECONCILIATION_ISSUE_DESCRIPTIONS,
  RECONCILIATION_STATUS_LABELS,
} from "./inventory-reconciliation.constants";

/**
 * Displays the primary reconciliation status.
 */
function ReconciliationStatusBadge({
  status,
}: {
  status: InventoryReconciliationStatus;
}) {
  const isConsistent = status === "CONSISTENT";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${getReconciliationStatusClassName(
        status,
      )}`}
    >
      {isConsistent ? <CheckCircle2 size={14} /> : <AlertTriangle size={14} />}

      {RECONCILIATION_STATUS_LABELS[status]}
    </span>
  );
}

/**
 * Displays a reconciliation record and its detected issues.
 */
export default function InventoryReconciliationRecordCard({
  record,
}: {
  record: InventoryReconciliationRecord;
}) {
  const productName = record.variant.product?.name ?? "محصول نامشخص";

  return (
    <article className="space-y-4 rounded-xl border border-[#eae9e3] p-4">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div className="min-w-0">
          <h3 className="font-semibold text-gray-800">{productName}</h3>

          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
            <span dir="ltr">SKU: {record.variant.sku}</span>

            <span>انبار: {record.warehouse.name}</span>

            <span>
              شناسه تنوع: {formatReconciliationQuantity(record.variantId)}
            </span>
          </div>
        </div>

        <ReconciliationStatusBadge status={record.status} />
      </div>

      <div className="grid grid-cols-2 gap-3 rounded-xl bg-[#fafbf8] p-3 sm:grid-cols-4">
        <div>
          <p className="text-xs text-gray-400">موجودی فعلی</p>

          <p className="mt-1 font-semibold text-gray-800">
            {formatReconciliationQuantity(record.currentQuantity)}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-400">آخرین موجودی ثبت‌شده</p>

          <p className="mt-1 font-semibold text-gray-800">
            {formatReconciliationQuantity(record.lastMovementAfterQuantity)}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-400">اختلاف موجودی فیزیکی</p>

          <p
            className={`mt-1 font-semibold ${
              record.difference !== null && record.difference !== 0
                ? "text-red-600"
                : "text-gray-800"
            }`}
          >
            {formatReconciliationQuantity(record.difference)}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-400">تعداد گردش‌ها</p>

          <p className="mt-1 font-semibold text-gray-800">
            {formatReconciliationQuantity(record.movementCount)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
        <div>
          <p className="text-xs text-gray-400">موجودی رزروشده فعلی</p>

          <p className="mt-1 font-medium text-gray-700">
            {formatReconciliationQuantity(
              record.stock?.reservedQuantity ?? null,
            )}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-400">موجودی رزروشده محاسبه‌شده</p>

          <p className="mt-1 font-medium text-gray-700">
            {formatReconciliationQuantity(record.calculatedReservedQuantity)}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-400">اختلاف رزرو</p>

          <p
            className={`mt-1 font-medium ${
              record.reservedDifference !== null &&
              record.reservedDifference !== 0
                ? "text-red-600"
                : "text-gray-700"
            }`}
          >
            {formatReconciliationQuantity(record.reservedDifference)}
          </p>
        </div>
      </div>

      {record.issues.length > 0 && (
        <div className="space-y-2 border-t border-[#f0f0eb] pt-3">
          <p className="text-xs font-semibold text-gray-600">
            موارد شناسایی‌شده
          </p>

          {record.issues.map((issue) => (
            <div
              key={issue}
              className="flex items-start gap-2 text-xs leading-6 text-gray-600"
            >
              <AlertTriangle
                size={14}
                className="mt-1 shrink-0 text-amber-600"
              />

              <div>
                <span className="font-medium">
                  {RECONCILIATION_STATUS_LABELS[issue]}:
                </span>{" "}
                {RECONCILIATION_ISSUE_DESCRIPTIONS[issue]}
              </div>
            </div>
          ))}
        </div>
      )}
    </article>
  );
}
