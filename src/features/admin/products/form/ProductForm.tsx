"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ImagePlus,
  LoaderCircle,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
} from "lucide-react";

import { clientApi } from "@/lib/api/client";

type ApiEnvelope<T> = {
  success: boolean;
  data: T;
  meta?: unknown;
  message?: string;
};

type Category = {
  id: number;
  name: string;
  active: boolean;
};

type Brand = {
  id: number;
  name: string;
  active: boolean;
};

type Warehouse = {
  id: number;
  name: string;
  active: boolean;
};

type ProductMedia = {
  id?: number;
  mediaId?: number;
  alt?: string | null;
  sortOrder?: number;
  isPrimary?: boolean;
  media?: {
    id: number;
    path: string;
    mimeType?: string | null;
  };
};

type VariantStock = {
  id?: number;
  warehouseId?: number;
  quantity: number;
  reserved?: number;
  warehouse?: {
    id: number;
    name: string;
  };
};

type ProductVariant = {
  id?: number;
  sku: string;
  barcode?: string | null;
  price: number;
  comparePrice?: number | null;
  active: boolean;
  isDefault: boolean;
  minOrderQuantity: number;
  orderQuantityStep: number;
  sortOrder: number;
  stocks: VariantStock[];
  attributeValues?: unknown[];
};

type AdminProduct = {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
  shortDescription?: string | null;
  status: "DRAFT" | "ACTIVE" | "INACTIVE";
  featured: boolean;
  primaryCategory?: Category | null;
  primaryCategoryId?: number | null;
  categories?: Category[];
  brand?: Brand | null;
  brandId?: number | null;
  variants: ProductVariant[];
  media?: ProductMedia[];
};

type ProductFormProps = {
  productId?: string;
};

type VariantFormValue = {
  id?: number;
  sku: string;
  barcode: string;
  price: string;
  comparePrice: string;
  active: boolean;
  isDefault: boolean;
  minOrderQuantity: string;
  orderQuantityStep: string;
  sortOrder: string;
  stocks: Record<number, string>;
  originalStocks: Record<number, number>;
};

type MediaFormValue = {
  mediaId: number;
  path: string;
  alt: string;
  isPrimary: boolean;
};

type FormValues = {
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  status: AdminProduct["status"];
  featured: boolean;
  primaryCategoryId: string;
  categoryIds: string[];
  brandId: string;
  variants: VariantFormValue[];
  media: MediaFormValue[];
};

const inputClass =
  "w-full rounded-xl border border-[#eae9e3] bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#78936e] focus:ring-2 focus:ring-[#edf4e9] disabled:cursor-not-allowed disabled:bg-gray-50";

const labelClass = "mb-2 block text-sm font-medium text-gray-700";

const cardClass = "rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6";

const emptyVariant = (): VariantFormValue => ({
  sku: "",
  barcode: "",
  price: "",
  comparePrice: "",
  active: true,
  isDefault: false,
  minOrderQuantity: "1",
  orderQuantityStep: "1",
  sortOrder: "0",
  stocks: {},
  originalStocks: {},
});

/**
 * Extracts the payload from the standard backend response envelope.
 *
 * @param response - Response returned by the BFF API.
 * @returns The response data.
 */
function unwrap<T>(response: ApiEnvelope<T> | T): T {
  if (
    response &&
    typeof response === "object" &&
    "data" in response &&
    "success" in response
  ) {
    return (response as ApiEnvelope<T>).data;
  }

  return response as T;
}

/**
 * Creates an editable variant model from an API variant.
 *
 * Physical stock and reserved stock are kept separate. The editable
 * quantity represents the desired physical quantity for each warehouse.
 *
 * @param variant - Variant returned by the backend.
 * @returns Editable variant values.
 */
function mapVariant(variant: ProductVariant): VariantFormValue {
  const stocks: Record<number, string> = {};
  const originalStocks: Record<number, number> = {};

  for (const stock of variant.stocks ?? []) {
    const warehouseId = stock.warehouse?.id ?? stock.warehouseId;

    if (!warehouseId) continue;

    stocks[warehouseId] = String(stock.quantity);
    originalStocks[warehouseId] = Number(stock.quantity);
  }

  return {
    id: variant.id,
    sku: variant.sku ?? "",
    barcode: variant.barcode ?? "",
    price: String(variant.price ?? ""),
    comparePrice:
      variant.comparePrice == null ? "" : String(variant.comparePrice),
    active: variant.active ?? true,
    isDefault: variant.isDefault ?? false,
    minOrderQuantity: String(variant.minOrderQuantity ?? 1),
    orderQuantityStep: String(variant.orderQuantityStep ?? 1),
    sortOrder: String(variant.sortOrder ?? 0),
    stocks,
    originalStocks,
  };
}

/**
 * Converts an API product into the form's editable state.
 *
 * @param product - Product returned by the backend.
 * @returns Initial form values.
 */
function mapProduct(product: AdminProduct): FormValues {
  return {
    name: product.name ?? "",
    slug: product.slug ?? "",
    description: product.description ?? "",
    shortDescription: product.shortDescription ?? "",
    status: product.status ?? "DRAFT",
    featured: Boolean(product.featured),
    primaryCategoryId: product.primaryCategory?.id
      ? String(product.primaryCategory.id)
      : product.primaryCategoryId
        ? String(product.primaryCategoryId)
        : "",
    categoryIds: (product.categories ?? []).map((category) =>
      String(category.id),
    ),
    brandId: product.brand?.id
      ? String(product.brand.id)
      : product.brandId
        ? String(product.brandId)
        : "",
    variants: (product.variants ?? []).map(mapVariant),
    media: (product.media ?? []).map((item) => ({
      mediaId: item.media?.id ?? item.mediaId ?? 0,
      path: item.media?.path ?? "",
      alt: item.alt ?? "",
      isPrimary: Boolean(item.isPrimary),
    })),
  };
}

/**
 * Creates an empty form state for a new product.
 *
 * @returns Empty product form values.
 */
function createEmptyValues(): FormValues {
  return {
    name: "",
    slug: "",
    description: "",
    shortDescription: "",
    status: "DRAFT",
    featured: false,
    primaryCategoryId: "",
    categoryIds: [],
    brandId: "",
    variants: [emptyVariant()],
    media: [],
  };
}

/**
 * Builds the product payload expected by the backend create/update DTOs.
 *
 * Existing variant stock changes are converted into quantity deltas.
 * New variants receive initial stock quantities instead.
 *
 * @param values - Current form values.
 * @param isEditing - Whether the product already exists.
 * @returns A DTO-compatible product payload.
 */
function buildPayload(values: FormValues, isEditing: boolean) {
  const variants = values.variants.map((variant) => {
    const common = {
      sku: variant.sku.trim(),
      barcode: variant.barcode.trim() || null,
      price: Number(variant.price),
      comparePrice: variant.comparePrice ? Number(variant.comparePrice) : null,
      active: variant.active,
      isDefault: variant.isDefault,
      minOrderQuantity: Number(variant.minOrderQuantity),
      orderQuantityStep: Number(variant.orderQuantityStep),
      sortOrder: Number(variant.sortOrder),
    };

    const stockEntries = Object.entries(variant.stocks)
      .map(([warehouseId, quantity]) => ({
        warehouseId: Number(warehouseId),
        quantity: Number(quantity),
      }))
      .filter(
        (stock) =>
          Number.isInteger(stock.quantity) &&
          stock.quantity >= 0 &&
          Number.isInteger(stock.warehouseId),
      );

    if (!isEditing || !variant.id) {
      return {
        ...common,
        stocks: stockEntries,
      };
    }

    return {
      ...common,
      id: variant.id,
      stocks: stockEntries
        .map((stock) => ({
          warehouseId: stock.warehouseId,
          quantityDelta:
            stock.quantity - (variant.originalStocks[stock.warehouseId] ?? 0),
        }))
        .filter((stock) => stock.quantityDelta !== 0),
    };
  });

  const primaryCategoryId = values.primaryCategoryId
    ? Number(values.primaryCategoryId)
    : null;

  const categoryIds = Array.from(
    new Set(
      [
        ...values.categoryIds.map(Number),
        ...(primaryCategoryId ? [primaryCategoryId] : []),
      ].filter((id) => Number.isInteger(id) && id > 0),
    ),
  );

  return {
    name: values.name.trim(),
    slug: values.slug.trim() || undefined,
    description: values.description.trim() || null,
    shortDescription: values.shortDescription.trim() || null,
    status: values.status,
    featured: values.featured,
    primaryCategoryId,
    categoryIds,
    brandId: values.brandId ? Number(values.brandId) : null,
    variants,
    media: values.media.map((item, index) => ({
      mediaId: item.mediaId,
      alt: item.alt.trim() || null,
      sortOrder: index,
      isPrimary: item.isPrimary,
    })),
  };
}

/**
 * Renders the connected product create/edit form.
 *
 * The component loads product details and catalog options through the
 * same-origin BFF routes. Product mutations are submitted to the admin
 * product API, while media files use a dedicated multipart upload route.
 *
 * @param props - Optional product identifier for edit mode.
 * @returns Product management form.
 */
export default function ProductForm({ productId }: ProductFormProps) {
  const router = useRouter();
  const isEditing = Boolean(productId);

  const [values, setValues] = useState<FormValues>(createEmptyValues);
  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  /**
   * Loads the product and the catalog data required by the form.
   */
  const loadForm = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const requests = await Promise.all([
        clientApi<ApiEnvelope<Category[]> | Category[]>(
          "/admin/catalog/categories",
        ),
        clientApi<ApiEnvelope<Brand[]> | Brand[]>("/admin/catalog/brands"),
        clientApi<ApiEnvelope<Warehouse[]> | Warehouse[]>(
          "/admin/catalog/warehouses",
        ),
        ...(productId
          ? [
              clientApi<ApiEnvelope<AdminProduct> | AdminProduct>(
                `/admin/products/${productId}`,
              ),
            ]
          : []),
      ]);

      setCategories(
        unwrap(requests[0] as ApiEnvelope<Category[]> | Category[]),
      );
      setBrands(unwrap(requests[1] as ApiEnvelope<Brand[]> | Brand[]));
      setWarehouses(
        unwrap(requests[2] as ApiEnvelope<Warehouse[]> | Warehouse[]),
      );

      if (productId) {
        const product = unwrap(
          requests[3] as ApiEnvelope<AdminProduct> | AdminProduct,
        );

        setValues(mapProduct(product));
      } else {
        setValues(createEmptyValues());
      }
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "دریافت اطلاعات فرم با خطا مواجه شد",
      );
    } finally {
      setLoading(false);
    }
  }, [productId]);

  useEffect(() => {
    void loadForm();
  }, [loadForm]);

  const activeCategories = useMemo(
    () => categories.filter((category) => category.active),
    [categories],
  );

  const activeBrands = useMemo(
    () => brands.filter((brand) => brand.active),
    [brands],
  );

  const activeWarehouses = useMemo(
    () => warehouses.filter((warehouse) => warehouse.active),
    [warehouses],
  );

  /**
   * Updates one top-level form field.
   *
   * @param field - Form property to update.
   * @param value - New field value.
   */
  function updateField<K extends keyof FormValues>(
    field: K,
    value: FormValues[K],
  ) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  /**
   * Updates one property of a variant at the supplied index.
   *
   * @param index - Variant index.
   * @param field - Variant property.
   * @param value - New property value.
   */
  function updateVariant<K extends keyof VariantFormValue>(
    index: number,
    field: K,
    value: VariantFormValue[K],
  ) {
    setValues((current) => ({
      ...current,
      variants: current.variants.map((variant, variantIndex) =>
        variantIndex === index ? { ...variant, [field]: value } : variant,
      ),
    }));
  }

  /**
   * Changes a variant's desired stock quantity for one warehouse.
   *
   * @param index - Variant index.
   * @param warehouseId - Warehouse identifier.
   * @param quantity - Desired physical stock quantity.
   */
  function updateVariantStock(
    index: number,
    warehouseId: number,
    quantity: string,
  ) {
    setValues((current) => ({
      ...current,
      variants: current.variants.map((variant, variantIndex) =>
        variantIndex === index
          ? {
              ...variant,
              stocks: {
                ...variant.stocks,
                [warehouseId]: quantity,
              },
            }
          : variant,
      ),
    }));
  }

  /**
   * Adds a new variant to the product.
   */
  function addVariant() {
    setValues((current) => ({
      ...current,
      variants: [...current.variants, emptyVariant()],
    }));
  }

  /**
   * Removes a variant from the editable collection.
   *
   * The backend remains responsible for enforcing historical order and
   * inventory restrictions when an existing variant is omitted.
   *
   * @param index - Variant index to remove.
   */
  function removeVariant(index: number) {
    setValues((current) => {
      const variants = current.variants.filter(
        (_, variantIndex) => variantIndex !== index,
      );

      if (variants.length > 0 && !variants.some((item) => item.isDefault)) {
        variants[0] = { ...variants[0], isDefault: true };
      }

      return { ...current, variants };
    });
  }

  /**
   * Sets one variant as the product's default variant.
   *
   * @param index - Selected variant index.
   */
  function setDefaultVariant(index: number) {
    setValues((current) => ({
      ...current,
      variants: current.variants.map((variant, variantIndex) => ({
        ...variant,
        isDefault: variantIndex === index,
      })),
    }));
  }

  /**
   * Uploads an image through the multipart BFF endpoint and attaches the
   * returned Media record to the product form.
   *
   * @param file - Image selected by the administrator.
   */
  async function uploadMedia(file: File) {
    setUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/admin/media/upload", {
        method: "POST",
        credentials: "same-origin",
        body: formData,
      });

      const result = (await response.json().catch(() => null)) as ApiEnvelope<{
        id: number;
        path: string;
      }> | null;

      if (!response.ok || !result?.data?.id) {
        throw new Error(result?.message ?? "آپلود تصویر با خطا مواجه شد");
      }

      setValues((current) => ({
        ...current,
        media: [
          ...current.media,
          {
            mediaId: result.data.id,
            path: result.data.path,
            alt: current.name,
            isPrimary: current.media.length === 0,
          },
        ],
      }));
    } catch (uploadError) {
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "آپلود تصویر با خطا مواجه شد",
      );
    } finally {
      setUploading(false);
    }
  }

  /**
   * Removes a media assignment from the product payload.
   *
   * This does not delete the underlying reusable Media record.
   *
   * @param mediaId - Media record identifier.
   */
  function removeMedia(mediaId: number) {
    setValues((current) => {
      const media = current.media.filter((item) => item.mediaId !== mediaId);

      if (media.length > 0 && !media.some((item) => item.isPrimary)) {
        media[0] = { ...media[0], isPrimary: true };
      }

      return { ...current, media };
    });
  }

  /**
   * Marks one media assignment as the product's primary image.
   *
   * @param mediaId - Media record identifier.
   */
  function setPrimaryMedia(mediaId: number) {
    setValues((current) => ({
      ...current,
      media: current.media.map((item) => ({
        ...item,
        isPrimary: item.mediaId === mediaId,
      })),
    }));
  }

  /**
   * Validates and submits the product create/update request.
   *
   * @param event - Form submission event.
   */
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (values.variants.length === 0) {
      setError("محصول باید حداقل یک متغیر داشته باشد");
      return;
    }

    if (!values.variants.some((variant) => variant.isDefault)) {
      setError("یکی از متغیرها را به‌عنوان متغیر پیش‌فرض انتخاب کن");
      return;
    }

    const invalidVariant = values.variants.some(
      (variant) =>
        !variant.sku.trim() ||
        variant.price === "" ||
        !Number.isInteger(Number(variant.price)) ||
        Number(variant.price) < 0 ||
        Number(variant.minOrderQuantity) < 1 ||
        Number(variant.orderQuantityStep) < 1,
    );

    if (invalidVariant) {
      setError("اطلاعات SKU، قیمت و حداقل تعداد سفارش متغیرها را بررسی کن");
      return;
    }

    setSaving(true);

    try {
      const payload = buildPayload(values, isEditing);

      if (isEditing) {
        await clientApi(`/admin/products/${productId}`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        });
      } else {
        await clientApi("/admin/products", {
          method: "POST",
          body: JSON.stringify(payload),
        });
      }

      setSuccess("اطلاعات محصول با موفقیت ذخیره شد");
      router.push("/admin/products");
      router.refresh();
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "ذخیره محصول با خطا مواجه شد",
      );
    } finally {
      setSaving(false);
    }
  }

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
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/admin/products"
            className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-[#123f35]"
          >
            <ArrowRight size={16} />
            بازگشت به محصولات
          </Link>

          <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
            {isEditing ? "ویرایش محصول" : "افزودن محصول جدید"}
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            اطلاعات محصول، متغیرها و موجودی انبار را مدیریت کن.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving || uploading}
          className="inline-flex items-center gap-2 rounded-xl bg-[#123f35] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1b5547] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? (
            <LoaderCircle size={17} className="animate-spin" />
          ) : (
            <Save size={17} />
          )}
          {saving ? "در حال ذخیره..." : "ذخیره محصول"}
        </button>
      </div>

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
          <section className={cardClass}>
            <h2 className="mb-5 font-bold text-gray-800">اطلاعات عمومی</h2>

            <div className="space-y-5">
              <div>
                <label htmlFor="name" className={labelClass}>
                  نام محصول <span className="text-red-500">*</span>
                </label>
                <input
                  id="name"
                  required
                  maxLength={250}
                  value={values.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  placeholder="مثلاً کاغذ تحریر A4"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="slug" className={labelClass}>
                  آدرس محصول (Slug)
                </label>
                <input
                  id="slug"
                  dir="ltr"
                  maxLength={270}
                  value={values.slug}
                  onChange={(event) => updateField("slug", event.target.value)}
                  placeholder="a4-paper"
                  className={`${inputClass} text-left`}
                />
                <p className="mt-2 text-xs text-gray-400">
                  در صورت خالی بودن، آدرس توسط سرور تولید می‌شود.
                </p>
              </div>

              <div>
                <label htmlFor="shortDescription" className={labelClass}>
                  توضیح کوتاه
                </label>
                <textarea
                  id="shortDescription"
                  rows={2}
                  value={values.shortDescription}
                  onChange={(event) =>
                    updateField("shortDescription", event.target.value)
                  }
                  className={`${inputClass} resize-y`}
                />
              </div>

              <div>
                <label htmlFor="description" className={labelClass}>
                  توضیحات کامل
                </label>
                <textarea
                  id="description"
                  rows={6}
                  value={values.description}
                  onChange={(event) =>
                    updateField("description", event.target.value)
                  }
                  placeholder="توضیحات و مشخصات محصول..."
                  className={`${inputClass} resize-y`}
                />
              </div>
            </div>
          </section>

          <section className={cardClass}>
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-gray-800">متغیرهای محصول</h2>
                <p className="mt-1 text-xs text-gray-400">
                  هر متغیر یک SKU، قیمت و موجودی مستقل دارد.
                </p>
              </div>

              <button
                type="button"
                onClick={addVariant}
                className="inline-flex items-center gap-2 rounded-lg border border-[#dce8d6] px-3 py-2 text-xs font-medium text-[#315b3d] hover:bg-[#edf4e9]"
              >
                <Plus size={15} />
                افزودن متغیر
              </button>
            </div>

            <div className="space-y-5">
              {values.variants.map((variant, index) => (
                <div
                  key={variant.id ?? `new-variant-${index}`}
                  className="rounded-xl border border-[#eae9e3] p-4 sm:p-5"
                >
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <h3 className="text-sm font-bold text-gray-800">
                        متغیر {index + 1}
                      </h3>
                      {variant.isDefault && (
                        <span className="rounded-full bg-[#edf4e9] px-2.5 py-1 text-[11px] text-[#315b3d]">
                          پیش‌فرض
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => removeVariant(index)}
                      disabled={values.variants.length === 1}
                      className="inline-flex items-center gap-1 text-xs text-red-500 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Trash2 size={14} />
                      حذف
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className={labelClass}>
                        SKU <span className="text-red-500">*</span>
                      </label>
                      <input
                        required
                        dir="ltr"
                        maxLength={100}
                        value={variant.sku}
                        onChange={(event) =>
                          updateVariant(index, "sku", event.target.value)
                        }
                        placeholder="PAP-A4-001"
                        className={`${inputClass} text-left`}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>بارکد</label>
                      <input
                        dir="ltr"
                        maxLength={100}
                        value={variant.barcode}
                        onChange={(event) =>
                          updateVariant(index, "barcode", event.target.value)
                        }
                        className={`${inputClass} text-left`}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>
                        قیمت (تومان) <span className="text-red-500">*</span>
                      </label>
                      <input
                        required
                        type="number"
                        min="0"
                        step="1"
                        value={variant.price}
                        onChange={(event) =>
                          updateVariant(index, "price", event.target.value)
                        }
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>قیمت مقایسه‌ای</label>
                      <input
                        type="number"
                        min="0"
                        step="1"
                        value={variant.comparePrice}
                        onChange={(event) =>
                          updateVariant(
                            index,
                            "comparePrice",
                            event.target.value,
                          )
                        }
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>حداقل تعداد سفارش</label>
                      <input
                        type="number"
                        min="1"
                        step="1"
                        value={variant.minOrderQuantity}
                        onChange={(event) =>
                          updateVariant(
                            index,
                            "minOrderQuantity",
                            event.target.value,
                          )
                        }
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>گام تعداد سفارش</label>
                      <input
                        type="number"
                        min="1"
                        step="1"
                        value={variant.orderQuantityStep}
                        onChange={(event) =>
                          updateVariant(
                            index,
                            "orderQuantityStep",
                            event.target.value,
                          )
                        }
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-5 border-t border-[#f0efe9] pt-4">
                    <label className="flex items-center gap-2 text-sm text-gray-600">
                      <input
                        type="checkbox"
                        checked={variant.active}
                        onChange={(event) =>
                          updateVariant(index, "active", event.target.checked)
                        }
                        className="accent-[#123f35]"
                      />
                      فعال
                    </label>

                    <label className="flex items-center gap-2 text-sm text-gray-600">
                      <input
                        type="radio"
                        name="defaultVariant"
                        checked={variant.isDefault}
                        onChange={() => setDefaultVariant(index)}
                        className="accent-[#123f35]"
                      />
                      متغیر پیش‌فرض
                    </label>
                  </div>

                  <div className="mt-5 border-t border-[#f0efe9] pt-4">
                    <h4 className="mb-3 text-sm font-semibold text-gray-700">
                      موجودی انبارها
                    </h4>

                    {activeWarehouses.length === 0 ? (
                      <p className="text-xs text-gray-400">
                        انبار فعالی برای تخصیص موجودی وجود ندارد.
                      </p>
                    ) : (
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {activeWarehouses.map((warehouse) => (
                          <div key={warehouse.id}>
                            <label className={labelClass}>
                              {warehouse.name}
                            </label>
                            <input
                              type="number"
                              min="0"
                              step="1"
                              value={variant.stocks[warehouse.id] ?? "0"}
                              onChange={(event) =>
                                updateVariantStock(
                                  index,
                                  warehouse.id,
                                  event.target.value,
                                )
                              }
                              className={inputClass}
                            />
                            {variant.id && (
                              <p className="mt-1 text-[11px] text-gray-400">
                                موجودی فعلی:{" "}
                                {variant.originalStocks[warehouse.id] ?? 0}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className={cardClass}>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-gray-800">تصاویر محصول</h2>
                <p className="mt-1 text-xs text-gray-400">
                  تصویر اصلی محصول را مشخص کن.
                </p>
              </div>

              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#dce8d6] px-3 py-2 text-xs font-medium text-[#315b3d] hover:bg-[#edf4e9]">
                {uploading ? (
                  <LoaderCircle size={15} className="animate-spin" />
                ) : (
                  <Upload size={15} />
                )}
                آپلود تصویر
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  className="hidden"
                  disabled={uploading}
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (file) void uploadMedia(file);
                    event.currentTarget.value = "";
                  }}
                />
              </label>
            </div>

            {values.media.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#d9d8d0] px-4 py-10 text-center text-gray-400">
                <ImagePlus size={30} />
                <p className="mt-3 text-sm">هنوز تصویری اضافه نشده است.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {values.media.map((item) => (
                  <div
                    key={item.mediaId}
                    className="overflow-hidden rounded-xl border border-[#eae9e3]"
                  >
                    <div className="aspect-square bg-[#f7f7f3]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.path}
                        alt={item.alt}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <div className="space-y-2 p-3">
                      <input
                        value={item.alt}
                        onChange={(event) =>
                          setValues((current) => ({
                            ...current,
                            media: current.media.map((media) =>
                              media.mediaId === item.mediaId
                                ? { ...media, alt: event.target.value }
                                : media,
                            ),
                          }))
                        }
                        placeholder="متن جایگزین تصویر"
                        className="w-full rounded-lg border border-[#eae9e3] px-2 py-2 text-xs outline-none focus:border-[#78936e]"
                      />

                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setPrimaryMedia(item.mediaId)}
                          className={`text-xs ${
                            item.isPrimary
                              ? "font-semibold text-[#315b3d]"
                              : "text-gray-500"
                          }`}
                        >
                          {item.isPrimary
                            ? "تصویر اصلی"
                            : "انتخاب به‌عنوان اصلی"}
                        </button>

                        <button
                          type="button"
                          onClick={() => removeMedia(item.mediaId)}
                          aria-label="حذف تصویر از محصول"
                          className="text-red-500"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        <div className="space-y-6">
          <section className={cardClass}>
            <h2 className="mb-5 font-bold text-gray-800">انتشار محصول</h2>

            <div className="space-y-4">
              <div>
                <label htmlFor="status" className={labelClass}>
                  وضعیت
                </label>
                <select
                  id="status"
                  value={values.status}
                  onChange={(event) =>
                    updateField(
                      "status",
                      event.target.value as AdminProduct["status"],
                    )
                  }
                  className={inputClass}
                >
                  <option value="DRAFT">پیش‌نویس</option>
                  <option value="ACTIVE">فعال</option>
                  <option value="INACTIVE">غیرفعال</option>
                </select>
              </div>

              <label className="flex items-center gap-2 text-sm text-gray-600">
                <input
                  type="checkbox"
                  checked={values.featured}
                  onChange={(event) =>
                    updateField("featured", event.target.checked)
                  }
                  className="accent-[#123f35]"
                />
                محصول ویژه
              </label>
            </div>
          </section>

          <section className={cardClass}>
            <h2 className="mb-5 font-bold text-gray-800">دسته‌بندی و برند</h2>

            <div className="space-y-4">
              <div>
                <label htmlFor="primaryCategory" className={labelClass}>
                  دسته‌بندی اصلی
                </label>
                <select
                  id="primaryCategory"
                  value={values.primaryCategoryId}
                  onChange={(event) =>
                    updateField("primaryCategoryId", event.target.value)
                  }
                  className={inputClass}
                >
                  <option value="">بدون دسته‌بندی اصلی</option>
                  {activeCategories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>دسته‌بندی‌های مرتبط</label>
                <div className="max-h-56 space-y-2 overflow-y-auto rounded-xl border border-[#eae9e3] p-3">
                  {activeCategories.length === 0 ? (
                    <p className="text-xs text-gray-400">
                      دسته‌بندی فعالی وجود ندارد.
                    </p>
                  ) : (
                    activeCategories.map((category) => (
                      <label
                        key={category.id}
                        className="flex items-center gap-2 text-sm text-gray-600"
                      >
                        <input
                          type="checkbox"
                          checked={values.categoryIds.includes(
                            String(category.id),
                          )}
                          onChange={(event) => {
                            const selected = new Set(values.categoryIds);

                            if (event.target.checked) {
                              selected.add(String(category.id));
                            } else {
                              selected.delete(String(category.id));
                            }

                            updateField("categoryIds", [...selected]);
                          }}
                          className="accent-[#123f35]"
                        />
                        {category.name}
                      </label>
                    ))
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="brand" className={labelClass}>
                  برند
                </label>
                <select
                  id="brand"
                  value={values.brandId}
                  onChange={(event) =>
                    updateField("brandId", event.target.value)
                  }
                  className={inputClass}
                >
                  <option value="">بدون برند</option>
                  {activeBrands.map((brand) => (
                    <option key={brand.id} value={brand.id}>
                      {brand.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          <button
            type="submit"
            disabled={saving || uploading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#123f35] px-5 py-3.5 text-sm font-medium text-white transition hover:bg-[#1b5547] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? (
              <LoaderCircle size={17} className="animate-spin" />
            ) : (
              <Save size={17} />
            )}
            {saving ? "در حال ذخیره..." : "ذخیره محصول"}
          </button>
        </div>
      </div>
    </form>
  );
}
