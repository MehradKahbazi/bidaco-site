import type {
  AdminProduct,
  ApiEnvelope,
  FormValues,
  ProductVariant,
  VariantFormValue,
} from "../types/product-form.types";

/**
 * Extracts the payload from the standard backend response envelope.
 *
 * @param response - Response returned by the BFF API.
 * @returns The response data.
 */
export function unwrap<T>(response: ApiEnvelope<T> | T): T {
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
 * Creates an empty editable variant.
 *
 * @returns An empty variant form value.
 */
export function emptyVariant(): VariantFormValue {
  return {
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
  };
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
export function mapVariant(variant: ProductVariant): VariantFormValue {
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
export function mapProduct(product: AdminProduct): FormValues {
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
export function createEmptyValues(): FormValues {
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
export function buildPayload(values: FormValues, isEditing: boolean) {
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
