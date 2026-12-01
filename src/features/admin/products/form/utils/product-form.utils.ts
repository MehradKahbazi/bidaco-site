import type {
  AdminProduct,
  ApiEnvelope,
  FormValues,
  ProductAttribute,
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
    attributes: {},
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
    specifications: [],
  };
}

/**
 * Builds the product payload expected by the backend create/update DTOs.
 *
 * Converts editable product data into API-compatible values, including:
 * - Product information and category assignments.
 * - Variant attributes, pricing and ordering constraints.
 * - Initial stock quantities or stock quantity deltas.
 * - Product-level specifications.
 * - Product media assignments.
 *
 * Existing variant stock changes are converted into quantity deltas.
 * Product specifications are validated against active catalog attributes.
 *
 * @param values - Current product form values.
 * @param isEditing - Whether the product already exists.
 * @param productAttributes - Active product-level catalog attributes.
 * @returns A DTO-compatible product payload.
 * @throws Error when stock quantities or specifications are invalid.
 */
export function buildPayload(
  values: FormValues,
  isEditing: boolean,
  productAttributes: ProductAttribute[],
) {
  /**
   * Converts editable variants into backend-compatible payload objects.
   */
  const variants = values.variants.map((variant) => {
    /**
     * Converts selected attribute value IDs into the structure
     * expected by CreateVariantAttributeDto.
     *
     * Each selected value is submitted separately because the backend
     * identifies variant attributes through attributeValueId.
     */
    const attributes = Object.values(variant.attributes)
      .flat()
      .map((attributeValueId) => ({
        attributeValueId,
      }));

    /**
     * Normalizes common variant fields.
     */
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
      attributes,
    };

    /**
     * Converts editable warehouse quantities into numeric stock entries.
     */
    const stockEntries = Object.entries(variant.stocks).map(
      ([warehouseId, rawQuantity]) => {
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
      },
    );

    /**
     * Returns the complete initial stock quantities for new variants.
     */
    if (!isEditing || !variant.id) {
      return {
        ...common,
        stocks: stockEntries,
      };
    }

    /**
     * Converts edited stock quantities into differences from original values.
     * Unchanged warehouse quantities are excluded from the update payload.
     */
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

  /**
   * Normalizes the primary category identifier.
   */
  const primaryCategoryId = values.primaryCategoryId
    ? Number(values.primaryCategoryId)
    : null;

  /**
   * Combines selected categories with the primary category.
   * Invalid identifiers and duplicate values are excluded.
   */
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
   * Tracks attribute identifiers to prevent duplicate specifications.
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

    /**
     * Validates and converts text-based specifications.
     */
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

      /**
       * Validates and converts numeric specifications.
       */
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

      /**
       * Validates and converts single-selection specifications.
       */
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

      /**
       * Validates and converts multiple-selection specifications.
       */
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

      /**
       * Validates and converts boolean specifications.
       */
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

  /**
   * Returns the final payload expected by the product API.
   */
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
