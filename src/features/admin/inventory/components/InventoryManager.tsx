"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Package,
  AlertTriangle,
  XCircle,
  ArrowDownToLine,
  ArrowUpFromLine,
  SlidersHorizontal,
  History,
  X,
  Plus,
  Minus,
  RefreshCw,
  ClipboardList,
} from "lucide-react";

import type {
  InventoryItem,
  InventoryMovement,
  InventoryMovementType,
  InventoryStatus,
} from "../types/inventory.types";

import { mockInventory, mockInventoryMovements } from "../data/inventory.mock";

type MovementFilter = "all" | InventoryMovementType;

type AdjustmentMode = "in" | "out" | "adjustment";

const inputClass =
  "w-full rounded-xl border border-[#eae9e3] bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#78936e] focus:ring-2 focus:ring-[#edf4e9]";

function getInventoryStatus(item: InventoryItem): InventoryStatus {
  if (item.stock === 0) return "out-of-stock";

  if (item.stock <= item.lowStockThreshold) {
    return "low-stock";
  }

  return "in-stock";
}

const statusLabels: Record<InventoryStatus, string> = {
  "in-stock": "موجود",
  "low-stock": "موجودی کم",
  "out-of-stock": "ناموجود",
};

const movementLabels: Record<InventoryMovementType, string> = {
  in: "ورود کالا",
  out: "خروج کالا",
  adjustment: "اصلاح موجودی",
};

export default function InventoryManager() {
  const [items, setItems] = useState(mockInventory);
  const [movements, setMovements] = useState(mockInventoryMovements);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);

  const [movementMode, setMovementMode] = useState<AdjustmentMode>("in");

  const [quantity, setQuantity] = useState("");
  const [note, setNote] = useState("");
  const [threshold, setThreshold] = useState("");
  const [formError, setFormError] = useState("");
  const [notice, setNotice] = useState("");

  const [historyProductId, setHistoryProductId] = useState("all");

  const categories = useMemo(
    () => [...new Set(items.map((item) => item.category))],
    [items],
  );

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const searchMatch =
        item.productName.includes(search) ||
        item.sku.toLowerCase().includes(search.toLowerCase()) ||
        item.productId.toLowerCase().includes(search.toLowerCase());

      const statusMatch =
        statusFilter === "all" || getInventoryStatus(item) === statusFilter;

      const categoryMatch =
        categoryFilter === "all" || item.category === categoryFilter;

      return searchMatch && statusMatch && categoryMatch;
    });
  }, [items, search, statusFilter, categoryFilter]);

  const totalUnits = items.reduce((sum, item) => sum + item.stock, 0);

  const lowStockCount = items.filter(
    (item) => getInventoryStatus(item) === "low-stock",
  ).length;

  const outOfStockCount = items.filter(
    (item) => getInventoryStatus(item) === "out-of-stock",
  ).length;

  const filteredMovements = movements.filter(
    (movement) =>
      historyProductId === "all" || movement.productId === historyProductId,
  );

  const openAdjustment = (item: InventoryItem, mode: AdjustmentMode) => {
    setSelectedItem(item);
    setMovementMode(mode);
    setQuantity("");
    setNote("");
    setThreshold(String(item.lowStockThreshold));
    setFormError("");
  };

  const closeAdjustment = () => {
    setSelectedItem(null);
    setFormError("");
  };

  const handleAdjustment = () => {
  if (!selectedItem) return;

  const parsedQuantity = Number(quantity);

  const isValidQuantity =
    Number.isInteger(parsedQuantity) &&
    (movementMode === "adjustment"
      ? parsedQuantity >= 0
      : parsedQuantity > 0);

  if (!isValidQuantity) {
    setFormError(
      movementMode === "adjustment"
        ? "موجودی نهایی باید عدد صحیح و صفر یا بیشتر باشد."
        : "تعداد باید عدد صحیح و بزرگ‌تر از صفر باشد.",
    );
    return;
  }

  let newStock = selectedItem.stock;

  if (movementMode === "in") {
    newStock += parsedQuantity;
  } else if (movementMode === "out") {
    if (parsedQuantity > selectedItem.stock) {
      setFormError("مقدار خروج نمی‌تواند از موجودی فعلی بیشتر باشد.");
      return;
    }

    newStock -= parsedQuantity;
  } else {
    newStock = parsedQuantity;
  }

  const parsedThreshold = Number(threshold);

  if (!Number.isInteger(parsedThreshold) || parsedThreshold < 0) {
    setFormError("حد هشدار باید یک عدد صحیح و صفر یا بیشتر باشد.");
    return;
  }

  const movement: InventoryMovement = {
    id: `MOV-${Date.now()}`,
    productId: selectedItem.productId,
    productName: selectedItem.productName,
    type: movementMode,
    quantity:
      movementMode === "adjustment"
        ? Math.abs(newStock - selectedItem.stock)
        : parsedQuantity,
    previousStock: selectedItem.stock,
    newStock,
    note:
      note.trim() ||
      (movementMode === "in"
        ? "ثبت ورود کالا"
        : movementMode === "out"
          ? "ثبت خروج کالا"
          : "اصلاح موجودی"),
    createdAt: new Date().toLocaleString("fa-IR"),
  };

  setItems((current) =>
    current.map((item) =>
      item.productId === selectedItem.productId
        ? {
            ...item,
            stock: newStock,
            lowStockThreshold: parsedThreshold,
            updatedAt: new Date().toLocaleDateString("fa-IR"),
          }
        : item,
    ),
  );

  setMovements((current) => [movement, ...current]);

  setNotice(`موجودی «${selectedItem.productName}» به‌روزرسانی شد.`);

  closeAdjustment();
};

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
          مدیریت موجودی انبار
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          کنترل موجودی، ثبت ورود و خروج و بررسی گردش کالا
        </p>
      </div>

      {notice && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-xl border border-[#dce8d6] bg-[#edf4e9] px-4 py-3 text-sm text-[#315b3d]"
        >
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice("")}
            aria-label="بستن پیام"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="تعداد محصولات انبار"
          value={items.length}
          icon={<Package size={20} />}
        />
        <StatCard
          title="مجموع واحدهای موجود"
          value={totalUnits}
          icon={<ClipboardList size={20} />}
        />
        <StatCard
          title="نیازمند تأمین"
          value={lowStockCount}
          icon={<AlertTriangle size={20} />}
        />
        <StatCard
          title="ناموجود"
          value={outOfStockCount}
          icon={<XCircle size={20} />}
        />
      </div>

      {/* Inventory list */}
      <section className="overflow-hidden rounded-2xl border border-[#eae9e3] bg-white">
        <div className="border-b border-[#f0f0eb] p-4 sm:p-5">
          <div className="mb-4">
            <h2 className="font-bold text-gray-800">موجودی محصولات</h2>
            <p className="mt-1 text-xs text-gray-400">
              وضعیت فعلی موجودی هر محصول را بررسی کن.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
            <div className="relative lg:col-span-1">
              <Search
                size={18}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="جست‌وجوی محصول یا SKU..."
                className={`${inputClass} pr-10`}
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className={inputClass}
            >
              <option value="all">همه دسته‌بندی‌ها</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className={inputClass}
            >
              <option value="all">همه وضعیت‌ها</option>
              <option value="in-stock">موجود</option>
              <option value="low-stock">موجودی کم</option>
              <option value="out-of-stock">ناموجود</option>
            </select>
          </div>
        </div>

        {/* Desktop table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[900px] text-right">
            <thead className="bg-[#fafbf8] text-xs text-gray-500">
              <tr>
                <th className="px-5 py-4 font-medium">محصول</th>
                <th className="px-5 py-4 font-medium">دسته‌بندی</th>
                <th className="px-5 py-4 font-medium">موجودی</th>
                <th className="px-5 py-4 font-medium">حد هشدار</th>
                <th className="px-5 py-4 font-medium">وضعیت</th>
                <th className="px-5 py-4 font-medium">عملیات</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#f0f0eb]">
              {filteredItems.map((item) => (
                <tr
                  key={item.productId}
                  className="transition hover:bg-[#fcfcfa]"
                >
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-gray-800">
                      {item.productName}
                    </p>
                    <p
                      dir="ltr"
                      className="mt-1 text-right text-xs text-gray-400"
                    >
                      {item.sku}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-500">
                    {item.category}
                  </td>

                  <td className="px-5 py-4 text-sm font-semibold text-gray-700">
                    {item.stock.toLocaleString("fa-IR")}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-500">
                    {item.lowStockThreshold.toLocaleString("fa-IR")}
                  </td>

                  <td className="px-5 py-4">
                    <InventoryStatusBadge item={item} />
                  </td>

                  <td className="px-5 py-4">
                    <InventoryActions
                      item={item}
                      onIn={() => openAdjustment(item, "in")}
                      onOut={() => openAdjustment(item, "out")}
                      onAdjust={() => openAdjustment(item, "adjustment")}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredItems.length === 0 && <EmptyState />}

        {/* Mobile cards */}
        <div className="space-y-3 p-3 md:hidden">
          {filteredItems.map((item) => (
            <div
              key={item.productId}
              className="rounded-xl border border-[#eae9e3] p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-medium text-gray-800">
                    {item.productName}
                  </p>
                  <p
                    dir="ltr"
                    className="mt-1 text-right text-xs text-gray-400"
                  >
                    {item.sku}
                  </p>
                </div>
                <InventoryStatusBadge item={item} />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#f0f0eb] pt-3 text-xs">
                <InfoItem
                  label="موجودی فعلی"
                  value={item.stock.toLocaleString("fa-IR")}
                />
                <InfoItem
                  label="حد هشدار"
                  value={item.lowStockThreshold.toLocaleString("fa-IR")}
                />
                <InfoItem label="دسته‌بندی" value={item.category} />
                <InfoItem label="شناسه" value={item.productId} />
              </div>

              <div className="mt-3 border-t border-[#f0f0eb] pt-3">
                <InventoryActions
                  item={item}
                  onIn={() => openAdjustment(item, "in")}
                  onOut={() => openAdjustment(item, "out")}
                  onAdjust={() => openAdjustment(item, "adjustment")}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-[#f0f0eb] px-4 py-4 text-xs text-gray-400 sm:px-5">
          نمایش {filteredItems.length.toLocaleString("fa-IR")} از{" "}
          {items.length.toLocaleString("fa-IR")} محصول
        </div>
      </section>

      {/* Movement history */}
      <section className="overflow-hidden rounded-2xl border border-[#eae9e3] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f0f0eb] p-4 sm:p-5">
          <div>
            <h2 className="font-bold text-gray-800">تاریخچه گردش انبار</h2>
            <p className="mt-1 text-xs text-gray-400">
              آخرین عملیات ثبت‌شده روی موجودی محصولات
            </p>
          </div>

          <select
            value={historyProductId}
            onChange={(e) => setHistoryProductId(e.target.value)}
            className="max-w-full rounded-xl border border-[#eae9e3] bg-white px-3 py-2.5 text-xs text-gray-600 outline-none focus:border-[#78936e]"
          >
            <option value="all">همه محصولات</option>
            {items.map((item) => (
              <option key={item.productId} value={item.productId}>
                {item.productName}
              </option>
            ))}
          </select>
        </div>

        <div className="divide-y divide-[#f0f0eb]">
          {filteredMovements.length > 0 ? (
            filteredMovements.map((movement) => (
              <MovementRow key={movement.id} movement={movement} />
            ))
          ) : (
            <div className="px-5 py-10 text-center text-sm text-gray-400">
              سابقه‌ای برای این محصول ثبت نشده است.
            </div>
          )}
        </div>

        <div className="border-t border-[#f0f0eb] px-5 py-3 text-xs text-gray-400">
          {filteredMovements.length.toLocaleString("fa-IR")} عملیات ثبت‌شده
        </div>
      </section>

      {/* Adjustment modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeAdjustment();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="inventory-modal-title"
            className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-5 shadow-xl sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id="inventory-modal-title"
                  className="font-bold text-gray-800"
                >
                  {movementMode === "in"
                    ? "ثبت ورود کالا"
                    : movementMode === "out"
                      ? "ثبت خروج کالا"
                      : "اصلاح موجودی"}
                </h2>
                <p className="mt-2 text-sm text-gray-500">
                  {selectedItem.productName}
                </p>
              </div>

              <button
                type="button"
                onClick={closeAdjustment}
                aria-label="بستن"
                className="flex size-9 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="mt-5 rounded-xl bg-[#f7f8f5] p-4">
              <p className="text-xs text-gray-500">موجودی فعلی</p>
              <p className="mt-1 text-xl font-bold text-[#123f35]">
                {selectedItem.stock.toLocaleString("fa-IR")}
                <span className="mr-1 text-xs font-normal text-gray-500">
                  واحد
                </span>
              </p>
            </div>

            <div className="mt-5">
              <label
                htmlFor="movement-quantity"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                {movementMode === "adjustment" ? "موجودی نهایی" : "تعداد"}
              </label>
              <input
                id="movement-quantity"
                type="number"
                min={movementMode === "adjustment" ? "0" : "1"}
                step="1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder={
                  movementMode === "adjustment"
                    ? "موجودی صحیح را وارد کن"
                    : "تعداد کالا"
                }
                className={inputClass}
              />
              {movementMode === "adjustment" && (
                <p className="mt-2 text-xs leading-6 text-gray-400">
                  عدد واردشده جایگزین موجودی فعلی می‌شود.
                </p>
              )}
            </div>

            <div className="mt-4">
              <label
                htmlFor="threshold"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                حد هشدار موجودی
              </label>
              <input
                id="threshold"
                type="number"
                min="0"
                step="1"
                value={threshold}
                onChange={(e) => setThreshold(e.target.value)}
                className={inputClass}
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="movement-note"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                توضیحات عملیات
              </label>
              <textarea
                id="movement-note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="دلیل ورود، خروج یا اصلاح موجودی..."
                className={`${inputClass} resize-y`}
              />
            </div>

            {formError && (
              <p role="alert" className="mt-3 text-sm text-red-500">
                {formError}
              </p>
            )}

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={closeAdjustment}
                className="flex-1 rounded-xl border border-[#eae9e3] px-4 py-3 text-sm text-gray-600 transition hover:bg-gray-50"
              >
                انصراف
              </button>

              <button
                type="button"
                onClick={handleAdjustment}
                className="flex-1 rounded-xl bg-[#123f35] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#1b5548]"
              >
                ثبت عملیات
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[#eae9e3] bg-white p-5">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm text-gray-500">{title}</span>
        <span className="flex size-10 items-center justify-center rounded-xl bg-[#edf4e9] text-[#315b3d]">
          {icon}
        </span>
      </div>
      <p className="mt-4 text-2xl font-bold text-[#123f35]">
        {value.toLocaleString("fa-IR")}
      </p>
    </div>
  );
}

function InventoryStatusBadge({ item }: { item: InventoryItem }) {
  const status = getInventoryStatus(item);

  const styles: Record<InventoryStatus, string> = {
    "in-stock": "bg-[#edf4e9] text-[#315b3d]",
    "low-stock": "bg-amber-50 text-amber-700",
    "out-of-stock": "bg-red-50 text-red-600",
  };

  return (
    <span
      className={`inline-flex shrink-0 rounded-full px-2.5 py-1 text-xs ${styles[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
}

function InventoryActions({
  item,
  onIn,
  onOut,
  onAdjust,
}: {
  item: InventoryItem;
  onIn: () => void;
  onOut: () => void;
  onAdjust: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={onIn}
        className="inline-flex items-center gap-1.5 rounded-lg bg-[#edf4e9] px-3 py-2 text-xs font-medium text-[#315b3d] transition hover:bg-[#e1ecd9]"
      >
        <ArrowDownToLine size={15} />
        ورود
      </button>

      <button
        type="button"
        onClick={onOut}
        disabled={item.stock === 0}
        className="inline-flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ArrowUpFromLine size={15} />
        خروج
      </button>

      <button
        type="button"
        onClick={onAdjust}
        className="inline-flex items-center gap-1.5 rounded-lg bg-[#f6f6f1] px-3 py-2 text-xs font-medium text-gray-600 transition hover:bg-[#eeeee7]"
      >
        <RefreshCw size={14} />
        اصلاح
      </button>
    </div>
  );
}

function MovementRow({ movement }: { movement: InventoryMovement }) {
  const isIn = movement.type === "in";
  const isOut = movement.type === "out";

  const icon = isIn ? (
    <ArrowDownToLine size={17} />
  ) : isOut ? (
    <ArrowUpFromLine size={17} />
  ) : (
    <SlidersHorizontal size={17} />
  );

  const colorClass = isIn
    ? "bg-[#edf4e9] text-[#315b3d]"
    : isOut
      ? "bg-red-50 text-red-500"
      : "bg-amber-50 text-amber-700";

  return (
    <div className="flex flex-wrap items-center gap-3 px-4 py-4 sm:px-5">
      <span
        className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${colorClass}`}
      >
        {icon}
      </span>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-gray-800">
          {movement.productName}
        </p>
        <p className="mt-1 text-xs text-gray-400">
          {movementLabels[movement.type]} · {movement.createdAt}
        </p>
        {movement.note && (
          <p className="mt-1 text-xs text-gray-500">{movement.note}</p>
        )}
      </div>

      <div className="text-left">
        <p
          className={`text-sm font-bold ${
            isIn ? "text-[#315b3d]" : isOut ? "text-red-500" : "text-amber-700"
          }`}
        >
          {isIn ? "+" : isOut ? "−" : "↔"}
          {movement.quantity.toLocaleString("fa-IR")}
        </p>
        <p className="mt-1 text-xs text-gray-400">
          {movement.previousStock.toLocaleString("fa-IR")} ←{" "}
          {movement.newStock.toLocaleString("fa-IR")}
        </p>
      </div>
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-gray-400">{label}</p>
      <p className="mt-1 font-medium text-gray-700">{value}</p>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="px-5 py-12 text-center">
      <Package size={32} className="mx-auto text-gray-300" />
      <p className="mt-3 text-sm font-medium text-gray-600">محصولی پیدا نشد</p>
      <p className="mt-1 text-xs text-gray-400">
        عبارت جست‌وجو یا فیلترها را تغییر بده.
      </p>
    </div>
  );
}
