import type {
  AdminProduct,
  ApiEnvelope,
  FormValues,
  ProductAttribute,
  ProductVariant,
  VariantFormValue,
} from "../types/product-form.types";

/**
 * Extracts the payload from the standard API response envelope.
 *
 * @typeParam T - Expected response data type.
 * @param response - Response returned by the API.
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
    attributes: {},
    maxOnlineOrderQuantity: "",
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

  const attributes: Record<number, number[]> = {};

  for (const item of variant.attributeValues ?? []) {
    const attributeId = item.attributeValue?.attribute?.id;
    const attributeValueId = item.attributeValue?.id ?? item.attributeValueId;

    if (!attributeId || !attributeValueId) continue;

    attributes[attributeId] ??= [];
    attributes[attributeId].push(attributeValueId);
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
    attributes,
    maxOnlineOrderQuantity: String(variant.maxOnlineOrderQuantity ?? ""),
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
    specifications: (product.specifications ?? []).map((specification) => ({
      attributeId:
        specification.attribute?.id ?? specification.attributeId ?? 0,
      attributeValueId:
        specification.attributeValue?.id != null
          ? String(specification.attributeValue.id)
          : specification.attributeValueId != null
            ? String(specification.attributeValueId)
            : "",
      attributeValueIds: (specification.attributeValues ?? []).map((item) =>
        String(item.id),
      ),
      value: specification.value ?? "",
      numericValue:
        specification.numericValue != null
          ? String(specification.numericValue)
          : "",
    })),
  };
}

/**
 * Creates an empty form state for a new product.
 *
 * The first variant is selected as the default variant so the initial
 * form state satisfies the product's default-variant requirement.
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
    variants: [
      {
        ...emptyVariant(),
        isDefault: true,
      },
    ],
    media: [],
    specifications: [],
  };
}

/**
 * Converts editable variant attributes into backend assignments.
 *
 * @param variant - Editable variant.
 * @returns Attribute assignments containing attributeValueId.
 */
function buildVariantAttributes(
  variant: VariantFormValue,
): Array<{ attributeValueId: number }> {
  return Object.values(variant.attributes ?? {})
    .flat()
    .map((attributeValueId) => ({
      attributeValueId,
    }));
}

/**
 * Converts editable warehouse quantities into validated stock entries.
 *
 * @param variant - Editable variant.
 * @returns Warehouse identifiers and desired physical quantities.
 * @throws Error when a warehouse identifier or quantity is invalid.
 */
function buildStockEntries(
  variant: VariantFormValue,
): Array<{ warehouseId: number; quantity: number }> {
  return Object.entries(variant.stocks).map(([warehouseId, rawQuantity]) => {
    const parsedWarehouseId = Number(warehouseId);
    const normalizedQuantity = rawQuantity.trim();
    const parsedQuantity = Number(normalizedQuantity);

    if (!Number.isInteger(parsedWarehouseId) || parsedWarehouseId <= 0) {
      throw new Error("شناسه یکی از انبارها معتبر نیست");
    }

    if (
      normalizedQuantity === "" ||
      !Number.isInteger(parsedQuantity) ||
      parsedQuantity < 0
    ) {
      throw new Error(
        `موجودی انبار با شناسه ${parsedWarehouseId} باید یک عدد صحیح و غیرمنفی باشد`,
      );
    }

    return {
      warehouseId: parsedWarehouseId,
      quantity: parsedQuantity,
    };
  });
}

/**
 * Converts desired stock quantities into backend-compatible updates.
 *
 * Product creation uses absolute initial quantities. Product editing uses
 * quantity deltas for both existing variants and newly added variants.
 *
 * A newly added variant has no previous stock, so its original quantity
 * is treated as zero.
 *
 * @param variant - Editable variant.
 * @param stockEntries - Validated desired warehouse quantities.
 * @param isEditing - Whether the parent product already exists.
 * @returns Stock payload compatible with the relevant backend DTO.
 */
function buildVariantStocks(
  variant: VariantFormValue,
  stockEntries: Array<{ warehouseId: number; quantity: number }>,
  isEditing: boolean,
):
  | Array<{ warehouseId: number; quantity: number }>
  | Array<{ warehouseId: number; quantityDelta: number }> {
  if (!isEditing) {
    return stockEntries;
  }

  return stockEntries
    .map((stock) => ({
      warehouseId: stock.warehouseId,
      quantityDelta:
        stock.quantity -
        (variant.id ? (variant.originalStocks[stock.warehouseId] ?? 0) : 0),
    }))
    .filter((stock) => stock.quantityDelta !== 0);
}

/**
 * Builds the product payload expected by the backend create/update DTOs.
 *
 * Existing variant stock changes are converted into quantity deltas.
 * Newly added variants during editing also use quantity deltas starting
 * from zero. Product specifications are validated against their catalog
 * attributes before being included in the payload.
 *
 * @param values - Current form values.
 * @param isEditing - Whether the product already exists.
 * @param productAttributes - Active product-level catalog attributes.
 * @returns A DTO-compatible product payload.
 * @throws Error when a stock or specification value is invalid.
 */
export function buildPayload(
  values: FormValues,
  isEditing: boolean,
  productAttributes: ProductAttribute[],
) {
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
      maxOnlineOrderQuantity: Number(variant.maxOnlineOrderQuantity),
      sortOrder: Number(variant.sortOrder),
      attributes: buildVariantAttributes(variant),
    };

    const stockEntries = buildStockEntries(variant);
    const stocks = buildVariantStocks(variant, stockEntries, isEditing);

    if (!isEditing) {
      return {
        ...common,
        stocks,
      };
    }

    return {
      ...common,
      ...(variant.id !== undefined ? { id: variant.id } : {}),
      stocks,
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

  /**
   * Creates a lookup map for active product-level attributes.
   */
  const attributeMap = new Map(
    productAttributes
      .filter((attribute) => attribute.active !== false)
      .map((attribute) => [attribute.id, attribute]),
  );

  /**
   * Prevents duplicate specifications for the same attribute.
   */
  const usedAttributeIds = new Set<number>();

  /**
   * Validates and converts product specifications into backend DTO values.
   */
  const specifications = values.specifications.flatMap<{
    attributeId: number;
    attributeValueId?: number;
    attributeValueIds?: number[];
    value?: string;
    numericValue?: number;
  }>((specification) => {
    const attribute = attributeMap.get(specification.attributeId);

    const attributeValueId = specification.attributeValueId.trim();
    const attributeValueIds = specification.attributeValueIds ?? [];
    const textValue = specification.value.trim();
    const numericInput = specification.numericValue.trim();

    /**
     * Skips specification rows that do not contain any entered value.
     */
    if (
      !attributeValueId &&
      attributeValueIds.length === 0 &&
      !textValue &&
      !numericInput
    ) {
      return [];
    }

    if (!attribute) {
      throw new Error("یکی از ویژگی‌های انتخاب‌شده معتبر یا فعال نیست");
    }

    if (usedAttributeIds.has(attribute.id)) {
      throw new Error("هر ویژگی محصول فقط یک‌بار می‌تواند ثبت شود");
    }

    usedAttributeIds.add(attribute.id);

    switch (attribute.type) {
      case "TEXT": {
        if (!textValue) {
          throw new Error(`مقدار متنی ویژگی «${attribute.name}» را وارد کن`);
        }

        if (textValue.length > 500) {
          throw new Error(
            `مقدار ویژگی «${attribute.name}» نباید بیشتر از ۵۰۰ کاراکتر باشد`,
          );
        }

        return [
          {
            attributeId: attribute.id,
            value: textValue,
          },
        ];
      }

      case "NUMBER": {
        if (!numericInput) {
          throw new Error(`مقدار عددی ویژگی «${attribute.name}» را وارد کن`);
        }

        const numericValue = Number(numericInput);

        if (!Number.isFinite(numericValue)) {
          throw new Error(
            `مقدار ویژگی «${attribute.name}» باید عدد معتبر باشد`,
          );
        }

        const decimalPart = numericInput.split(".")[1];

        if (decimalPart && decimalPart.length > 6) {
          throw new Error(
            `ویژگی «${attribute.name}» حداکثر ۶ رقم اعشار می‌پذیرد`,
          );
        }

        return [
          {
            attributeId: attribute.id,
            numericValue,
          },
        ];
      }

      case "SELECT":
      case "COLOR": {
        const selectedValueId = Number(attributeValueId);

        if (
          !attributeValueId ||
          !Number.isInteger(selectedValueId) ||
          !attribute.values.some((item) => item.id === selectedValueId)
        ) {
          throw new Error(
            `مقدار انتخاب‌شده برای ویژگی «${attribute.name}» معتبر نیست`,
          );
        }

        return [
          {
            attributeId: attribute.id,
            attributeValueId: selectedValueId,
          },
        ];
      }

      case "MULTI_SELECT": {
        const selectedValueIds = Array.from(
          new Set(attributeValueIds.map(Number)),
        );

        if (
          selectedValueIds.length === 0 ||
          selectedValueIds.some(
            (id) =>
              !Number.isInteger(id) ||
              !attribute.values.some((item) => item.id === id),
          )
        ) {
          throw new Error(
            `مقادیر انتخاب‌شده برای ویژگی «${attribute.name}» معتبر نیستند`,
          );
        }

        return [
          {
            attributeId: attribute.id,
            attributeValueIds: selectedValueIds,
          },
        ];
      }

      case "BOOLEAN": {
        if (textValue !== "true" && textValue !== "false") {
          throw new Error(
            `مقدار ویژگی «${attribute.name}» باید بله یا خیر باشد`,
          );
        }

        return [
          {
            attributeId: attribute.id,
            value: textValue,
          },
        ];
      }

      default:
        throw new Error(
          `نوع ویژگی «${attribute.name}» هنوز در فرم مشخصات محصول پشتیبانی نمی‌شود`,
        );
    }
  });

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
    specifications,
    media: values.media.map((item, index) => ({
      mediaId: item.mediaId,
      alt: item.alt.trim() || null,
      sortOrder: index,
      isPrimary: item.isPrimary,
    })),
  };
}
