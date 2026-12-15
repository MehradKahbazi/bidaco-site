"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from "react";
import { useRouter } from "next/navigation";

import { clientApi } from "@/lib/api/client";

import {
  buildPayload,
  createEmptyValues,
  mapProduct,
  unwrap,
} from "../utils/product-form.utils";

import type {
  AdminProduct,
  ApiEnvelope,
  Brand,
  CatalogAttribute,
  Category,
  FormValues,
  ProductAttribute,
  ProductMedia,
  ProductVariant,
  UseProductFormReturn,
  VariantAttribute,
  VariantFormValue,
  Warehouse,
} from "../types/product-form.types";

/**
 * Manages product form state, API requests, media uploads and submission.
 *
 * @param productId - Optional product identifier. When provided, the hook
 * loads the existing product and operates in edit mode.
 * @returns Product form state and actions.
 */
export function useProductForm(productId?: string): UseProductFormReturn {
  const router = useRouter();
  const isEditing = Boolean(productId);

  const [values, setValues] = useState<FormValues>(createEmptyValues);

  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);

  const [productAttributes, setProductAttributes] = useState<
    ProductAttribute[]
  >([]);

  const [variantAttributes, setVariantAttributes] = useState<
    VariantAttribute[]
  >([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  /**
   * Loads the product and catalog options required by the form.
   *
   * State updates happen after asynchronous requests resolve. The cleanup
   * flag prevents updates when the component unmounts or productId changes.
   */
  useEffect(() => {
    let cancelled = false;

    async function loadForm() {
      try {
        const requests = await Promise.all([
          clientApi<ApiEnvelope<Category[]> | Category[]>(
            "/admin/catalog/categories",
          ),

          clientApi<ApiEnvelope<Brand[]> | Brand[]>("/admin/catalog/brands"),

          clientApi<ApiEnvelope<Warehouse[]> | Warehouse[]>(
            "/admin/catalog/warehouses",
          ),

          clientApi<ApiEnvelope<CatalogAttribute[]> | CatalogAttribute[]>(
            "/admin/catalog/attributes",
          ),

          ...(productId
            ? [
                clientApi<ApiEnvelope<AdminProduct> | AdminProduct>(
                  `/admin/products/${productId}`,
                ),
              ]
            : []),
        ]);

        if (cancelled) return;

        setCategories(
          unwrap(requests[0] as ApiEnvelope<Category[]> | Category[]),
        );

        setBrands(unwrap(requests[1] as ApiEnvelope<Brand[]> | Brand[]));

        setWarehouses(
          unwrap(requests[2] as ApiEnvelope<Warehouse[]> | Warehouse[]),
        );

        const attributes = unwrap(
          requests[3] as ApiEnvelope<CatalogAttribute[]> | CatalogAttribute[],
        );

        setVariantAttributes(
          attributes.filter(
            (attribute): attribute is VariantAttribute =>
              attribute.scope === "VARIANT" &&
              attribute.active !== false &&
              ["SELECT", "MULTI_SELECT", "COLOR"].includes(attribute.type) &&
              attribute.values.length > 0,
          ),
        );

        setProductAttributes(
          attributes.filter(
            (attribute): attribute is ProductAttribute =>
              attribute.scope === "PRODUCT" && attribute.active !== false,
          ),
        );

        if (productId) {
          const product = unwrap(
            requests[4] as ApiEnvelope<AdminProduct> | AdminProduct,
          );

          setValues(mapProduct(product));
        } else {
          setValues(createEmptyValues());
        }
      } catch (loadError) {
        if (cancelled) return;

        setError(
          loadError instanceof Error
            ? loadError.message
            : "دریافت اطلاعات فرم با خطا مواجه شد",
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadForm();

    return () => {
      cancelled = true;
    };
  }, [productId]);

  /**
   * Returns only active product categories.
   */
  const activeCategories = useMemo(
    () => categories.filter((category) => category.active),
    [categories],
  );

  /**
   * Returns only active product brands.
   */
  const activeBrands = useMemo(
    () => brands.filter((brand) => brand.active),
    [brands],
  );

  /**
   * Returns only active warehouses.
   */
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
  const updateField = useCallback(
    <K extends keyof FormValues>(field: K, value: FormValues[K]) => {
      setValues((current) => ({
        ...current,
        [field]: value,
      }));
    },
    [],
  );

  /**
   * Updates one property of a variant.
   *
   * When the default variant is deactivated, the first remaining active
   * variant becomes the default.
   *
   * @param index - Variant index.
   * @param field - Variant property.
   * @param value - New property value.
   */
  const updateVariant = useCallback(
    <K extends keyof VariantFormValue>(
      index: number,
      field: K,
      value: VariantFormValue[K],
    ) => {
      setValues((current) => {
        const variants = current.variants.map((variant, variantIndex) =>
          variantIndex === index ? { ...variant, [field]: value } : variant,
        );

        const activeDefaultExists = variants.some(
          (variant) => variant.active && variant.isDefault,
        );

        if (!activeDefaultExists) {
          const fallbackIndex = variants.findIndex((variant) => variant.active);

          return {
            ...current,
            variants: variants.map((variant, variantIndex) => ({
              ...variant,
              isDefault: variantIndex === fallbackIndex,
            })),
          };
        }

        // An inactive variant must never remain the default.
        return {
          ...current,
          variants: variants.map((variant) => ({
            ...variant,
            isDefault: variant.active && variant.isDefault,
          })),
        };
      });
    },
    [],
  );

  /**
   * Updates the desired physical stock quantity for one warehouse.
   *
   * @param index - Variant index.
   * @param warehouseId - Warehouse identifier.
   * @param quantity - Desired physical stock quantity.
   */
  const updateVariantStock = useCallback(
    (index: number, warehouseId: number, quantity: string) => {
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
    },
    [],
  );

  /**
   * Adds a new variant with empty attributes and stock values.
   */
  const addVariant = useCallback(() => {
    setValues((current) => ({
      ...current,
      variants: [
        ...current.variants,
        {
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
        },
      ],
    }));
  }, []);

  /**
   * Removes a variant and ensures that a remaining active variant
   * is selected as the default when necessary.
   *
   * @param index - Variant index to remove.
   */
  const removeVariant = useCallback((index: number) => {
    setValues((current) => {
      const variants = current.variants.filter(
        (_, variantIndex) => variantIndex !== index,
      );

      const activeDefaultExists = variants.some(
        (variant) => variant.active && variant.isDefault,
      );

      if (!activeDefaultExists) {
        const fallbackIndex = variants.findIndex((variant) => variant.active);

        return {
          ...current,
          variants: variants.map((variant, variantIndex) => ({
            ...variant,
            isDefault: variantIndex === fallbackIndex,
          })),
        };
      }

      return {
        ...current,
        variants: variants.map((variant) => ({
          ...variant,
          isDefault: variant.active && variant.isDefault,
        })),
      };
    });
  }, []);

  /**
   * Sets an active variant as the product's default variant.
   *
   * Inactive variants cannot be selected as the default.
   *
   * @param index - Selected variant index.
   */
  const setDefaultVariant = useCallback((index: number) => {
    setValues((current) => {
      if (!current.variants[index]?.active) {
        return current;
      }

      return {
        ...current,
        variants: current.variants.map((variant, variantIndex) => ({
          ...variant,
          isDefault: variantIndex === index,
        })),
      };
    });
  }, []);

  /**
   * Uploads an image and attaches the returned media record to the form.
   *
   * @param file - Image selected by the administrator.
   */
  const uploadMedia = useCallback(async (file: File) => {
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

      if (!response.ok || !result?.data?.id || !result.data.path?.trim()) {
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
  }, []);

  /**
   * Removes a media assignment without deleting the reusable media record.
   *
   * @param mediaId - Media record identifier.
   */
  const removeMedia = useCallback((mediaId: number) => {
    setValues((current) => {
      const media = current.media.filter((item) => item.mediaId !== mediaId);

      if (media.length > 0 && !media.some((item) => item.isPrimary)) {
        media[0] = {
          ...media[0],
          isPrimary: true,
        };
      }

      return {
        ...current,
        media,
      };
    });
  }, []);

  /**
   * Marks one media assignment as the primary product image.
   *
   * @param mediaId - Media record identifier.
   */
  const setPrimaryMedia = useCallback((mediaId: number) => {
    setValues((current) => ({
      ...current,
      media: current.media.map((item) => ({
        ...item,
        isPrimary: item.mediaId === mediaId,
      })),
    }));
  }, []);

  /**
   * Updates the alternative text of one media assignment.
   *
   * @param mediaId - Media record identifier.
   * @param alt - New alternative text.
   */
  const updateMediaAlt = useCallback((mediaId: number, alt: string) => {
    setValues((current) => ({
      ...current,
      media: current.media.map((item) =>
        item.mediaId === mediaId ? { ...item, alt } : item,
      ),
    }));
  }, []);

  /**
   * Validates and submits the product create/update request.
   *
   * Performs client-side validation for:
   * - Variant existence and active status.
   * - Exactly one active default variant.
   * - SKU presence, length and uniqueness.
   * - Pricing and ordering constraints.
   * - Warehouse stock quantities.
   *
   * Builds the API payload and sends either a POST or PATCH request
   * depending on the current form mode.
   *
   * @param event - Product form submission event.
   * @returns A promise that resolves when submission handling completes.
   */
  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      if (saving) return;

      setError("");
      setSuccess("");

      try {
        /**
         * Ensures that the product contains at least one variant.
         */
        if (values.variants.length === 0) {
          throw new Error("محصول باید حداقل یک متغیر داشته باشد");
        }

        /**
         * Retrieves all currently active variants.
         */
        const activeVariants = values.variants.filter(
          (variant) => variant.active,
        );

        if (activeVariants.length === 0) {
          throw new Error("حداقل یک متغیر باید فعال باشد");
        }

        /**
         * Ensures that exactly one variant is marked as default.
         */
        const defaultVariants = values.variants.filter(
          (variant) => variant.isDefault,
        );

        if (defaultVariants.length !== 1) {
          throw new Error("محصول باید دقیقاً یک متغیر پیش‌فرض داشته باشد");
        }

        /**
         * Ensures that the default variant is active.
         */
        if (!defaultVariants[0].active) {
          throw new Error("متغیر پیش‌فرض باید فعال باشد");
        }

        /**
         * Normalizes SKU values before validating uniqueness.
         */
        const normalizedSkus = values.variants.map((variant) =>
          variant.sku.trim().toLowerCase(),
        );

        if (normalizedSkus.some((sku) => !sku)) {
          throw new Error("وارد کردن SKU برای تمام متغیرها الزامی است");
        }

        if (normalizedSkus.some((sku) => sku.length > 100)) {
          throw new Error("SKU نمی‌تواند بیشتر از ۱۰۰ کاراکتر باشد");
        }

        if (new Set(normalizedSkus).size !== normalizedSkus.length) {
          throw new Error("SKU متغیرها نباید تکراری باشند");
        }

        /**
         * Validates pricing, ordering and stock values for each variant.
         */
        for (const [index, variant] of values.variants.entries()) {
          const variantNumber = index + 1;

          const price = Number(variant.price);

          const comparePrice =
            variant.comparePrice.trim() === ""
              ? null
              : Number(variant.comparePrice);

          const minOrderQuantity = Number(variant.minOrderQuantity);

          const orderQuantityStep = Number(variant.orderQuantityStep);

          const sortOrder = Number(variant.sortOrder);

          if (!Number.isInteger(price) || price < 0) {
            throw new Error(`قیمت متغیر شماره ${variantNumber} معتبر نیست`);
          }

          if (
            comparePrice !== null &&
            (!Number.isInteger(comparePrice) || comparePrice < 0)
          ) {
            throw new Error(
              `قیمت مقایسه‌ای متغیر شماره ${variantNumber} معتبر نیست`,
            );
          }

          if (!Number.isInteger(minOrderQuantity) || minOrderQuantity < 1) {
            throw new Error(
              `حداقل تعداد سفارش متغیر شماره ${variantNumber} باید حداقل ۱ باشد`,
            );
          }

          if (!Number.isInteger(orderQuantityStep) || orderQuantityStep < 1) {
            throw new Error(
              `گام سفارش متغیر شماره ${variantNumber} باید حداقل ۱ باشد`,
            );
          }

          const maxOnlineOrderQuantity = Number(variant.maxOnlineOrderQuantity);

          if (
            !Number.isInteger(maxOnlineOrderQuantity) ||
            maxOnlineOrderQuantity < 1
          ) {
            throw new Error(
              `سقف خرید آنلاین متغیر شماره ${variantNumber} باید حداقل ۱ باشد`,
            );
          }

          if (!Number.isInteger(sortOrder) || sortOrder < 0) {
            throw new Error(
              `ترتیب نمایش متغیر شماره ${variantNumber} معتبر نیست`,
            );
          }

          /**
           * Validates warehouse identifiers and stock quantities.
           */
          for (const [warehouseId, rawQuantity] of Object.entries(
            variant.stocks,
          )) {
            const quantity = Number(rawQuantity);

            if (
              !Number.isInteger(Number(warehouseId)) ||
              Number(warehouseId) <= 0 ||
              !Number.isInteger(quantity) ||
              quantity < 0
            ) {
              throw new Error(
                `موجودی انبار متغیر شماره ${variantNumber} معتبر نیست`,
              );
            }
          }
        }

        setSaving(true);

        /**
         * Builds the normalized product payload.
         */
        const payload = buildPayload(values, isEditing, productAttributes);

        /**
         * Sends the appropriate create or update request.
         */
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

        /**
         * Redirects to the product list after successful submission.
         */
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
    },
    [values, saving, isEditing, productId, router, productAttributes],
  );

  return {
    values,

    categories,
    brands,
    warehouses,

    activeCategories,
    activeBrands,
    activeWarehouses,

    productAttributes,
    variantAttributes,

    loading,
    saving,
    uploading,

    error,
    success,

    isEditing,

    updateField,
    updateVariant,
    updateVariantStock,

    addVariant,
    removeVariant,
    setDefaultVariant,

    uploadMedia,
    removeMedia,
    setPrimaryMedia,
    updateMediaAlt,

    setError,
    handleSubmit,
  };
}
