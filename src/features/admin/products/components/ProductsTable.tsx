"use client";

import { useMemo, useState } from "react";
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
  AlertTriangle,
} from "lucide-react";
import type { AdminProduct, AdminProductStatus } from "../types/product.types";
import { mockAdminProducts } from "../data/products.mock";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("fa-IR").format(price);

const statusLabels: Record<AdminProductStatus, string> = {
  published: "منتشر شده",
  draft: "پیش‌نویس",
  archived: "بایگانی شده",
};

const statusStyles: Record<AdminProductStatus, string> = {
  published: "bg-green-50 text-green-700",
  draft: "bg-amber-50 text-amber-700",
  archived: "bg-gray-100 text-gray-600",
};

type DeleteModalProps = {
  product: AdminProduct | null;
  onClose: () => void;
  onConfirm: () => void;
};

function DeleteProductModal({ product, onClose, onConfirm }: DeleteModalProps) {
  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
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
          آیا از حذف محصول «{product.title}» مطمئن هستید؟ این عملیات در نسخه
          آزمایشی فقط از فهرست فعلی حذف می‌کند.
        </p>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-11 flex-1 rounded-xl border border-[#eae9e3] text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
          >
            انصراف
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="min-h-11 flex-1 rounded-xl bg-red-600 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            حذف محصول
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ProductsTable() {
  const [products, setProducts] = useState(mockAdminProducts);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("newest");
  const [productToDelete, setProductToDelete] = useState<AdminProduct | null>(
    null,
  );
  const [notice, setNotice] = useState("");

  const categories = useMemo(
    () => Array.from(new Set(products.map((product) => product.category))),
    [products],
  );

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    const result = products.filter((product) => {
      const matchesSearch =
        !normalizedSearch ||
        product.title.toLowerCase().includes(normalizedSearch) ||
        product.sku.toLowerCase().includes(normalizedSearch) ||
        product.id.toLowerCase().includes(normalizedSearch);

      const matchesCategory =
        category === "all" || product.category === category;

      const matchesStatus = status === "all" || product.status === status;

      return matchesSearch && matchesCategory && matchesStatus;
    });

    return [...result].sort((a, b) => {
      switch (sort) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "stock-asc":
          return a.stock - b.stock;
        case "stock-desc":
          return b.stock - a.stock;
        default:
          return b.id.localeCompare(a.id);
      }
    });
  }, [products, search, category, status, sort]);

  const publishedCount = products.filter(
    (product) => product.status === "published",
  ).length;

  const lowStockCount = products.filter(
    (product) => product.stock > 0 && product.stock <= 10,
  ).length;

  const outOfStockCount = products.filter(
    (product) => product.stock === 0,
  ).length;

  function confirmDelete() {
    if (!productToDelete) return;

    setProducts((current) =>
      current.filter((product) => product.id !== productToDelete.id),
    );

    setNotice(`محصول «${productToDelete.title}» حذف شد.`);
    setProductToDelete(null);
  }

  function resetFilters() {
    setSearch("");
    setCategory("all");
    setStatus("all");
    setSort("newest");
  }

  return (
    <div className="space-y-6">
      {/* Heading */}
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

      {/* Notice */}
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

      {/* Stats */}
      <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <StatCard label="کل محصولات" value={products.length} />
        <StatCard label="محصولات منتشرشده" value={publishedCount} />
        <StatCard label="موجودی کم" value={lowStockCount} warning />
        <StatCard label="ناموجود" value={outOfStockCount} warning />
      </section>

      {/* Filters */}
      <section className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-5">
        <div className="mb-4 flex items-center gap-2">
          <Filter size={18} className="text-[#78936e]" />
          <h2 className="text-sm font-bold text-[#123f35]">
            جستجو و فیلتر محصولات
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <div className="relative sm:col-span-2 xl:col-span-1">
            <Search
              size={18}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="نام، شناسه یا کد محصول..."
              className="h-11 w-full rounded-xl border border-[#eae9e3] bg-white pr-10 pl-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#78936e]"
            />
          </div>

          <FilterSelect
            value={category}
            onChange={setCategory}
            options={[
              { label: "همه دسته‌بندی‌ها", value: "all" },
              ...categories.map((item) => ({
                label: item,
                value: item,
              })),
            ]}
          />

          <FilterSelect
            value={status}
            onChange={setStatus}
            options={[
              { label: "همه وضعیت‌ها", value: "all" },
              { label: "منتشر شده", value: "published" },
              { label: "پیش‌نویس", value: "draft" },
              { label: "بایگانی شده", value: "archived" },
            ]}
          />

          <FilterSelect
            value={sort}
            onChange={setSort}
            options={[
              { label: "جدیدترین", value: "newest" },
              { label: "ارزان‌ترین", value: "price-asc" },
              { label: "گران‌ترین", value: "price-desc" },
              { label: "کمترین موجودی", value: "stock-asc" },
              { label: "بیشترین موجودی", value: "stock-desc" },
            ]}
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-gray-500">
            {filteredProducts.length.toLocaleString("fa-IR")} محصول پیدا شد
          </p>

          <button
            type="button"
            onClick={resetFilters}
            className="text-xs font-semibold text-[#456b50] hover:text-[#123f35]"
          >
            پاک کردن فیلترها
          </button>
        </div>
      </section>

      {/* Products */}
      <section className="overflow-hidden rounded-2xl border border-[#eae9e3] bg-white">
        <div className="flex items-center justify-between border-b border-[#eae9e3] px-4 py-4 sm:px-5">
          <h2 className="font-bold text-[#123f35]">فهرست محصولات</h2>
          <span className="text-xs text-gray-400">
            {products.length.toLocaleString("fa-IR")} محصول
          </span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center px-5 py-14 text-center">
            <span className="mb-4 grid size-14 place-items-center rounded-2xl bg-[#edf4e9] text-[#78936e]">
              <Package size={25} />
            </span>
            <h3 className="font-bold text-[#123f35]">محصولی پیدا نشد</h3>
            <p className="mt-2 text-sm text-gray-500">
              عبارت جستجو یا فیلترها را تغییر دهید.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 text-sm font-bold text-[#456b50]"
            >
              پاک کردن فیلترها
            </button>
          </div>
        ) : (
          <>
            {/* Mobile cards */}
            <div className="divide-y divide-[#f0f0eb] md:hidden">
              {filteredProducts.map((product) => (
                <ProductMobileCard
                  key={product.id}
                  product={product}
                  onDelete={() => setProductToDelete(product)}
                />
              ))}
            </div>

            {/* Desktop table */}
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
                  {filteredProducts.map((product) => (
                    <tr
                      key={product.id}
                      className="transition hover:bg-[#fafbf8]"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <ProductThumbnail product={product} />
                          <div>
                            <p className="font-bold text-[#123f35]">
                              {product.title}
                            </p>
                            <p className="mt-1 text-xs text-gray-400">
                              {product.createdAt}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-medium text-gray-600">
                          {product.id}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          {product.sku}
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                        {product.category}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 font-semibold text-gray-700">
                        {formatPrice(product.price)} تومان
                      </td>

                      <td className="whitespace-nowrap px-5 py-4">
                        <StockLabel stock={product.stock} />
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
      </section>

      <DeleteProductModal
        product={productToDelete}
        onClose={() => setProductToDelete(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}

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

function ProductThumbnail({ product }: { product: AdminProduct }) {
  return (
    <div className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-xl bg-[#f3f5f0]">
      {product.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={product.image}
          alt={product.title}
          className="size-full object-cover"
        />
      ) : (
        <Package size={21} className="text-[#78936e]" />
      )}
    </div>
  );
}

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

function StatusBadge({ status }: { status: AdminProductStatus }) {
  return (
    <span
      className={`rounded-lg px-2.5 py-1.5 text-xs font-medium ${statusStyles[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
}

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

function ProductMobileCard({
  product,
  onDelete,
}: {
  product: AdminProduct;
  onDelete: () => void;
}) {
  return (
    <article className="p-4">
      <div className="flex min-w-0 gap-3">
        <ProductThumbnail product={product} />

        <div className="min-w-0 flex-1">
          <h3 className="break-words text-sm font-bold leading-6 text-[#123f35]">
            {product.title}
          </h3>
          <p className="mt-1 text-xs text-gray-400">
            {product.id} · {product.sku}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <StatusBadge status={product.status} />
            <StockLabel stock={product.stock} />
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#f0f0eb] pt-3">
        <div>
          <p className="text-xs text-gray-400">{product.category}</p>
          <p className="mt-1 text-sm font-bold text-[#123f35]">
            {formatPrice(product.price)} تومان
          </p>
        </div>

        <ProductActions product={product} onDelete={onDelete} />
      </div>
    </article>
  );
}
