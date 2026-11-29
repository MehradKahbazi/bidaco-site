/**
 * Standard API response envelope.
 */
export type ApiEnvelope<T> = {
  success: boolean;
  data: T;
  meta?: unknown;
  message?: string;
};

/**
 * Product category returned by the admin API.
 */
export type Category = {
  id: number;
  name: string;
  active: boolean;
};

/**
 * Product brand returned by the admin API.
 */
export type Brand = {
  id: number;
  name: string;
  active: boolean;
};

/**
 * Warehouse returned by the admin API.
 */
export type Warehouse = {
  id: number;
  name: string;
  active: boolean;
};

/**
 * Catalog attribute types supported by the product form.
 */
export type CatalogAttributeType =
  | "TEXT"
  | "NUMBER"
  | "BOOLEAN"
  | "SELECT"
  | "MULTI_SELECT"
  | "COLOR";

/**
 * Catalog attribute scope.
 */
export type CatalogAttributeScope = "PRODUCT" | "VARIANT";

/**
 * Selectable value belonging to a catalog attribute.
 */
export type CatalogAttributeValue = {
  id: number;
  value: string;
  colorHex?: string | null;
};

/**
 * Catalog attribute returned by the admin API.
 */
export type CatalogAttribute = {
  id: number;
  name: string;
  type: CatalogAttributeType;
  scope: CatalogAttributeScope;
  unit?: string | null;
  active?: boolean;
  values: CatalogAttributeValue[];
};

/**
 * Attribute assigned to an individual product variant.
 */
export type VariantAttribute = CatalogAttribute & {
  scope: "VARIANT";
};

/**
 * Attribute assigned to the product itself.
 */
export type ProductAttribute = CatalogAttribute & {
  scope: "PRODUCT";
};

/**
 * Product media assignment returned by the API.
 */
export type ProductMedia = {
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

/**
 * Variant stock information for one warehouse.
 */
export type VariantStock = {
  id?: number;
  warehouseId?: number;
  quantity: number;
  reserved?: number;
  warehouse?: {
    id: number;
    name: string;
  };
};

/**
 * Attribute value assignment returned by the product API.
 */
export type ProductVariantAttributeValue = {
  id?: number;
  attributeValueId?: number;
  attributeValue?: {
    id: number;
    attribute?: {
      id: number;
    };
  };
};

/**
 * Product variant returned by the admin API.
 */
export type ProductVariant = {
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
  attributeValues?: ProductVariantAttributeValue[];
};

/**
 * Product returned by the admin API.
 */
export type AdminProduct = {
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
  specifications?: ProductSpecification[];
};

/**
 * Props accepted by the product form.
 */
export type ProductFormProps = {
  productId?: string;
};

/**
 * Editable variant state used by the form.
 */
export type VariantFormValue = {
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

  /**
   * Selected attribute value IDs grouped by attribute ID.
   */
  attributes: Record<number, number[]>;
};

/**
 * Editable media assignment state.
 */
export type MediaFormValue = {
  mediaId: number;
  path: string;
  alt: string;
  isPrimary: boolean;
};

/**
 * Complete editable product form state.
 */
export type FormValues = {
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
  specifications: ProductSpecificationFormValue[];
};

/**
 * State and actions exposed by the product form hook.
 */
export type UseProductFormReturn = {
  values: FormValues;

  categories: Category[];
  brands: Brand[];
  warehouses: Warehouse[];

  activeCategories: Category[];
  activeBrands: Brand[];
  activeWarehouses: Warehouse[];

  /** Active attributes available for product-level specifications. */
  productAttributes: ProductAttribute[];

  /** Active attributes available for variant configuration. */
  variantAttributes: VariantAttribute[];

  loading: boolean;
  saving: boolean;
  uploading: boolean;

  error: string;
  success: string;

  isEditing: boolean;

  updateField: <K extends keyof FormValues>(
    field: K,
    value: FormValues[K],
  ) => void;

  updateVariant: <K extends keyof VariantFormValue>(
    index: number,
    field: K,
    value: VariantFormValue[K],
  ) => void;

  updateVariantStock: (
    index: number,
    warehouseId: number,
    quantity: string,
  ) => void;

  addVariant: () => void;
  removeVariant: (index: number) => void;
  setDefaultVariant: (index: number) => void;

  uploadMedia: (file: File) => Promise<void>;
  removeMedia: (mediaId: number) => void;
  setPrimaryMedia: (mediaId: number) => void;
  updateMediaAlt: (mediaId: number, alt: string) => void;

  setError: (message: string) => void;

  handleSubmit: (event: React.FormEvent<HTMLFormElement>) => Promise<void>;
};

/**
 * Product-level specification returned by the API.
 */
export type ProductSpecification = {
  id?: number;
  attributeId?: number;

  attribute?: {
    id: number;
  };

  attributeValueId?: number | null;

  attributeValue?: {
    id: number;
  } | null;

  /**
   * Multiple selected values used by MULTI_SELECT attributes.
   */
  attributeValues?: CatalogAttributeValue[];

  value?: string | null;
  numericValue?: string | number | null;
};

/**
 * Editable product specification state.
 */
export type ProductSpecificationFormValue = {
  attributeId: number;
  attributeValueId: string;

  /**
   * Selected value IDs for MULTI_SELECT attributes.
   */
  attributeValueIds: string[];

  value: string;
  numericValue: string;
};
