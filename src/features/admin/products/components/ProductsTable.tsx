"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  Package,
  Pencil,
  Trash2,
  Eye,
  Filter,
  X,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  RefreshCw,
  AlertTriangle,
} from "lucide-react";

import { clientApi } from "@/lib/api/client";

import type {
  AdminProduct,
  AdminProductStatus,
  AdminProductsApiResponse,
  AdminProductsPageData,
} from "../types/product.types";

import {
  formatAdminPrice,
  getPrimaryProductVariant,
  getProductAvailableStock,
  getProductCategoryName,
} from "../types/product.types";

/**
 * Number of products requested from the backend for each listing page.
 *
 * This value respects the backend AdminProductsQueryDto maximum limit.
 */
const PAGE_SIZE = 20;

/**
 * Persian labels for the publication states supported by the backend.
 */
const STATUS_LABELS: Record<AdminProductStatus, string> = {
  ACTIVE: "فعال",
  DRAFT: "پیش‌نویس",
  INACTIVE: "غیرفعال",
};

/**
 * Tailwind classes associated with each backend publication state.
 */
const STATUS_STYLES: Record<AdminProductStatus, string> = {
  ACTIVE: "bg-green-50 text-green-700",
  DRAFT: "bg-amber-50 text-amber-700",
  INACTIVE: "bg-gray-100 text-gray-600",
};

/**
 * Represents the product selected for soft deletion.
 */
type DeleteModalProps = {
  product: AdminProduct | null;
  isDeleting: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

/**
 * Displays a confirmation dialog before sending a product deletion request.
 *
 * The dialog remains open while the request is being processed and prevents
 * duplicate submissions until the backend responds.
 *
 * @param props - Product, loading state, and dialog callbacks.
 * @returns Confirmation dialog or null when no product is selected.
 */
function DeleteProductModal({
  product,
  isDeleting,
  onClose,
  onConfirm,
}: DeleteModalProps) {
  if (!product) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isDeleting) {
          onClose();
        }
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-product-title"
        className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-2xl sm:p-6"
      >
        <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
          <Trash2 size={23} />
        </div>

        <h2
          id="delete-product-title"
          className="text-lg font-bold text-[#123f35]"
        >
          حذف محصول
        </h2>

        <p className="mt-3 text-sm leading-7 text-gray-500">
          آیا از حذف محصول «{product.name}» مطمئن هستید؟ این عملیات محصول را از
          فهرست فعال حذف می‌کند، اما اطلاعات تاریخی آن در پایگاه داده حفظ
          می‌شود.
        </p>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            className="min-h-11 flex-1 rounded-xl border border-[#eae9e3] text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            انصراف
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isDeleting && <RefreshCw size={15} className="animate-spin" />}
            {isDeleting ? "در حال حذف..." : "حذف محصول"}
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Renders the administrative product listing.
 *
 * The component uses the authenticated same-origin API route instead of
 * calling the NestJS backend directly from the browser.
 *
 * Search, status filtering, and pagination are performed by the backend.
 * Summary cards describe the currently loaded page except for the total
 * product count, which comes from the pagination metadata.
 *
 * @returns Responsive product listing for desktop and mobile screens.
 */
export default function ProductsTable() {
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<"all" | AdminProductStatus>("all");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: PAGE_SIZE,
    total: 0,
    totalPages: 0,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [productToDelete, setProductToDelete] = useState<AdminProduct | null>(
    null,
  );

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  /**
   * Loads one page of products using the backend search and status filters.
   *
   * The callback is recreated only when its query dependencies change.
   * This allows the effect below to refresh the listing consistently.
   */
  const loadProducts = useCallback(async () => {
    setIsLoading(true);
    setError("");

    const query = new URLSearchParams({
      page: String(page),
      limit: String(PAGE_SIZE),
    });

    if (search) {
      query.set("search", search);
    }

    if (status !== "all") {
      query.set("status", status);
    }

    try {
      const response = await clientApi<
        AdminProductsApiResponse<AdminProductsPageData>
      >(`/admin/products?${query.toString()}`);

      const result = response.data;

      setProducts(result.items ?? []);
      setPagination(result.meta);
    } catch (requestError) {
      setProducts([]);
      setError(
        requestError instanceof Error
          ? requestError.message
          : "دریافت فهرست محصولات با خطا مواجه شد",
      );
    } finally {
      setIsLoading(false);
    }
  }, [page, search, status]);

  /**
   * Refreshes the listing whenever its page, search term, or status changes.
   *
   * The timeout avoids sending a request for every individual keystroke.
   */
  useEffect(() => {
    const timeout = window.setTimeout(() => {
      void loadProducts();
    }, 250);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [loadProducts]);

  /**
   * Applies the search input and returns the listing to its first page.
   */
  function submitSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPage(1);
    setSearch(searchInput.trim());
  }

  /**
   * Changes the backend status filter and resets pagination.
   *
   * @param value - Selected backend publication state or all.
   */
  function changeStatus(value: string) {
    setPage(1);
    setStatus(value as "all" | AdminProductStatus);
  }

  /**
   * Clears all active listing filters.
   */
  function resetFilters() {
    setSearchInput("");
    setSearch("");
    setStatus("all");
    setPage(1);
  }

  /**
   * Sends a soft-delete request for the selected product.
   *
   * The product is removed from the visible list only after the backend
   * confirms the operation. A failed request leaves the listing unchanged.
   */
  async function confirmDelete() {
    if (!productToDelete || isDeleting) {
      return;
    }

    setIsDeleting(true);
    setError("");

    try {
      await clientApi<AdminProductsApiResponse<{ id: number; deleted: true }>>(
        `/admin/products/${productToDelete.id}`,
        {
          method: "DELETE",
        },
      );

      const deletedProduct = productToDelete;

      setProductToDelete(null);
      setNotice(`محصول «${deletedProduct.name}» با موفقیت حذف شد.`);

      /**
       * Reloading from the backend keeps the current page and total count
       * consistent with the database after the deletion.
       */
      await loadProducts();
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "حذف محصول با خطا مواجه شد",
      );
    } finally {
      setIsDeleting(false);
    }
  }

  const activeCount = products.filter(
    (product) => product.status === "ACTIVE",
  ).length;

  const draftCount = products.filter(
    (product) => product.status === "DRAFT",
  ).length;

  const inactiveCount = products.filter(
    (product) => product.status === "INACTIVE",
  ).length;

  const hasFilters = Boolean(search) || status !== "all";
  const canGoPrevious = page > 1;
  const canGoNext = pagination.totalPages > page;

  return (
    <div className="space-y-6" dir="rtl">
      {/* Page heading and create action */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-black text-[#123f35] sm:text-2xl">
            محصولات
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            مدیریت محصولات، قیمت‌ها و موجودی فروشگاه
          </p>
        </div>

        <Link
          href="/admin/products/new"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#123f35] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#1c5144]"
        >
          <Plus size={18} />
          افزودن محصول
        </Link>
      </div>

      {/* Success notification */}
      {notice && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-xl border border-green-100 bg-green-50 px-4 py-3 text-sm text-green-800"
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

      {/* API error notification */}
      {error && (
        <div
          role="alert"
          className="flex items-start justify-between gap-3 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm leading-7 text-red-700"
        >
          <span>{error}</span>

          <button
            type="button"
            onClick={() => setError("")}
            aria-label="بستن پیام خطا"
            className="mt-1 shrink-0"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* Summary cards */}
      <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <StatCard label="کل محصولات" value={pagination.total} />
        <StatCard label="فعال در این صفحه" value={activeCount} />
        <StatCard label="پیش‌نویس در این صفحه" value={draftCount} warning />
        <StatCard label="غیرفعال در این صفحه" value={inactiveCount} warning />
      </section>

      {/* Search and filters */}
      <section className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-5">
        <div className="mb-4 flex items-center gap-2">
          <Filter size={18} className="text-[#78936e]" />
          <h2 className="text-sm font-bold text-[#123f35]">
            جستجو و فیلتر محصولات
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <form
            onSubmit={submitSearch}
            className="flex min-w-0 gap-2 sm:col-span-1"
          >
            <div className="relative min-w-0 flex-1">
              <Search
                size={18}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                placeholder="نام محصول، شناسه یا SKU..."
                className="h-11 w-full rounded-xl border border-[#eae9e3] bg-white pr-10 pl-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#78936e]"
              />
            </div>

            <button
              type="submit"
              className="min-h-11 shrink-0 rounded-xl bg-[#123f35] px-4 text-sm font-semibold text-white transition hover:bg-[#1c5144]"
            >
              جستجو
            </button>
          </form>

          <FilterSelect
            value={status}
            onChange={changeStatus}
            options={[
              { label: "همه وضعیت‌ها", value: "all" },
              { label: "فعال", value: "ACTIVE" },
              { label: "پیش‌نویس", value: "DRAFT" },
              { label: "غیرفعال", value: "INACTIVE" },
            ]}
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-gray-500">
            {pagination.total.toLocaleString("fa-IR")} محصول در مجموع
          </p>

          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-semibold text-[#456b50] hover:text-[#123f35]"
            >
              پاک کردن فیلترها
            </button>
          )}
        </div>
      </section>

      {/* Product listing */}
      <section className="overflow-hidden rounded-2xl border border-[#eae9e3] bg-white">
        {isLoading ? (
          <div className="flex min-h-64 flex-col items-center justify-center gap-3 text-gray-400">
            <RefreshCw size={24} className="animate-spin text-[#78936e]" />
            <p className="text-sm">در حال دریافت محصولات...</p>
          </div>
        ) : error && products.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
            <AlertTriangle size={28} className="text-red-400" />
            <p className="mt-3 text-sm font-semibold text-gray-700">
              دریافت محصولات ناموفق بود
            </p>
            <button
              type="button"
              onClick={() => void loadProducts()}
              className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-xl bg-[#123f35] px-4 text-sm font-semibold text-white"
            >
              <RefreshCw size={15} />
              تلاش مجدد
            </button>
          </div>
        ) : products.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
            <Package size={32} className="text-[#a4b49b]" />
            <p className="mt-3 text-sm font-semibold text-gray-700">
              محصولی پیدا نشد
            </p>
            <p className="mt-1 text-xs text-gray-400">
              {hasFilters
                ? "فیلترها یا عبارت جستجو را تغییر دهید."
                : "هنوز محصولی در فروشگاه ثبت نشده است."}
            </p>
          </div>
        ) : (
          <>
            {/* Mobile product cards */}
            <div className="divide-y divide-[#f0f0eb] md:hidden">
              {products.map((product) => (
                <ProductMobileCard
                  key={product.id}
                  product={product}
                  onDelete={() => setProductToDelete(product)}
                />
              ))}
            </div>

            {/* Desktop product table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[850px] text-right text-sm">
                <thead className="bg-[#fafbf8] text-xs text-gray-500">
                  <tr>
                    <th className="px-5 py-4 font-medium">محصول</th>
                    <th className="px-5 py-4 font-medium">شناسه / SKU</th>
                    <th className="px-5 py-4 font-medium">دسته‌بندی</th>
                    <th className="px-5 py-4 font-medium">قیمت</th>
                    <th className="px-5 py-4 font-medium">موجودی</th>
                    <th className="px-5 py-4 font-medium">وضعیت</th>
                    <th className="px-5 py-4 font-medium">عملیات</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#f0f0eb]">
                  {products.map((product) => (
                    <tr
                      key={product.id}
                      className="transition hover:bg-[#fafbf8]"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <ProductThumbnail />
                          <div className="min-w-0">
                            <p className="font-bold text-[#123f35]">
                              {product.name}
                            </p>
                            <p className="mt-1 text-xs text-gray-400">
                              {formatDate(product.createdAt)}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-medium text-gray-600">
                          {product.id.toLocaleString("fa-IR")}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          {getPrimaryProductVariant(product)?.sku ?? "—"}
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                        {getProductCategoryName(product)}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 font-semibold text-gray-700">
                        {formatAdminPrice(
                          getPrimaryProductVariant(product)?.price,
                        )}{" "}
                        تومان
                      </td>

                      <td className="whitespace-nowrap px-5 py-4">
                        <StockLabel stock={getProductAvailableStock(product)} />
                      </td>

                      <td className="whitespace-nowrap px-5 py-4">
                        <StatusBadge status={product.status} />
                      </td>

                      <td className="px-5 py-4">
                        <ProductActions
                          product={product}
                          onDelete={() => setProductToDelete(product)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* Backend pagination controls */}
        {!isLoading && pagination.totalPages > 0 && (
          <div className="flex flex-col gap-3 border-t border-[#f0f0eb] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <p className="text-xs text-gray-500">
              صفحه {page.toLocaleString("fa-IR")} از{" "}
              {pagination.totalPages.toLocaleString("fa-IR")}
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!canGoPrevious}
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                className="inline-flex min-h-10 items-center gap-1 rounded-lg border border-[#eae9e3] px-3 text-xs font-semibold text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight size={15} />
                قبلی
              </button>

              <button
                type="button"
                disabled={!canGoNext}
                onClick={() =>
                  setPage((current) =>
                    Math.min(pagination.totalPages, current + 1),
                  )
                }
                className="inline-flex min-h-10 items-center gap-1 rounded-lg border border-[#eae9e3] px-3 text-xs font-semibold text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                بعدی
                <ChevronLeft size={15} />
              </button>
            </div>
          </div>
        )}
      </section>

      <DeleteProductModal
        product={productToDelete}
        isDeleting={isDeleting}
        onClose={() => setProductToDelete(null)}
        onConfirm={() => void confirmDelete()}
      />
    </div>
  );
}

/**
 * Renders a compact summary card.
 *
 * @param props - Label, numeric value, and optional warning appearance.
 * @returns Summary card.
 */
function StatCard({
  label,
  value,
  warning = false,
}: {
  label: string;
  value: number;
  warning?: boolean;
}) {
  return (
    <div className="min-w-0 rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-5">
      <p className="text-xs leading-6 text-gray-500 sm:text-sm">{label}</p>
      <p
        className={`mt-3 text-2xl font-black tabular-nums ${
          warning ? "text-amber-600" : "text-[#123f35]"
        }`}
      >
        {value.toLocaleString("fa-IR")}
      </p>
    </div>
  );
}

/**
 * Renders a reusable select control for product filters.
 *
 * @param props - Selected value, options, and change callback.
 * @returns Styled select control.
 */
function FilterSelect({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (value: string) => void;
  options: { label: string; value: string }[];
}) {
  return (
    <div className="relative min-w-0">
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 w-full appearance-none rounded-xl border border-[#eae9e3] bg-white px-3 pl-9 text-sm text-gray-600 outline-none transition focus:border-[#78936e]"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <ChevronDown
        size={16}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
      />
    </div>
  );
}

/**
 * Renders the placeholder thumbnail used by the product listing.
 *
 * The listing API returns media paths, but the public media URL convention
 * is not assumed here. Image rendering will be connected with the product
 * form and media configuration in the next product-management batch.
 *
 * @returns Product placeholder icon.
 */
function ProductThumbnail() {
  return (
    <div className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-xl bg-[#f3f5f0]">
      <Package size={21} className="text-[#78936e]" />
    </div>
  );
}

/**
 * Displays available inventory with low-stock and out-of-stock states.
 *
 * @param props - Available inventory quantity.
 * @returns Inventory label.
 */
function StockLabel({ stock }: { stock: number }) {
  if (stock === 0) {
    return <span className="text-xs font-semibold text-red-600">ناموجود</span>;
  }

  if (stock <= 10) {
    return (
      <span className="text-xs font-semibold text-amber-600">
        {stock.toLocaleString("fa-IR")} عدد · کم
      </span>
    );
  }

  return (
    <span className="text-xs text-gray-600">
      {stock.toLocaleString("fa-IR")} عدد
    </span>
  );
}

/**
 * Displays a product publication status.
 *
 * @param props - Backend product status.
 * @returns Styled status badge.
 */
function StatusBadge({ status }: { status: AdminProductStatus }) {
  return (
    <span
      className={`rounded-lg px-2.5 py-1.5 text-xs font-medium ${STATUS_STYLES[status]}`}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}

/**
 * Renders product-level navigation and deletion actions.
 *
 * @param props - Product and deletion callback.
 * @returns Action controls.
 */
function ProductActions({
  product,
  onDelete,
}: {
  product: AdminProduct;
  onDelete: () => void;
}) {
  return (
    <div className="flex items-center gap-1">
      <Link
        href={`/products/${product.slug}`}
        target="_blank"
        aria-label="مشاهده محصول"
        title="مشاهده محصول"
        className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-[#123f35]"
      >
        <Eye size={17} />
      </Link>

      <Link
        href={`/admin/products/${product.id}`}
        aria-label="ویرایش محصول"
        title="ویرایش محصول"
        className="rounded-lg p-2 text-gray-400 transition hover:bg-[#edf4e9] hover:text-[#123f35]"
      >
        <Pencil size={17} />
      </Link>

      <button
        type="button"
        onClick={onDelete}
        aria-label="حذف محصول"
        title="حذف محصول"
        className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-600"
      >
        <Trash2 size={17} />
      </button>
    </div>
  );
}

/**
 * Renders a product card for narrow screens.
 *
 * @param props - Product and deletion callback.
 * @returns Responsive product card.
 */
function ProductMobileCard({
  product,
  onDelete,
}: {
  product: AdminProduct;
  onDelete: () => void;
}) {
  const variant = getPrimaryProductVariant(product);
  const stock = getProductAvailableStock(product);

  return (
    <article className="p-4">
      <div className="flex min-w-0 gap-3">
        <ProductThumbnail />

        <div className="min-w-0 flex-1">
          <h3 className="break-words text-sm font-bold leading-6 text-[#123f35]">
            {product.name}
          </h3>

          <p className="mt-1 text-xs text-gray-400">
            {product.id.toLocaleString("fa-IR")} · {variant?.sku ?? "—"}
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-2">
            <StatusBadge status={product.status} />
            <StockLabel stock={stock} />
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

/**
 * Formats an ISO date string for the Persian admin interface.
 *
 * Invalid or missing date values are represented by an em dash.
 *
 * @param value - Date value returned by the backend.
 * @returns Localized date string.
 */
function formatDate(value: string | null | undefined): string {
  if (!value) {
    return "—";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}
