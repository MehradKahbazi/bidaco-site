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
  attributeValues?: unknown[];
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
