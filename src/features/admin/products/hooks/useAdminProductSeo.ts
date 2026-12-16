"use client";

import { useCallback, useEffect, useState } from "react";

import { getProductSeo, updateProductSeo } from "../api/product-seo.api";

import type {
  ProductSeoMetadata,
  UpdateProductSeoPayload,
} from "../api/product-seo.api";

/**
 * Manages SEO metadata for an admin product.
 *
 * Handles permission-aware data loading, local field updates,
 * and persisting changes through the product SEO API.
 *
 * @param productId - Product identifier.
 * @param enabled - Whether the user is allowed to read SEO metadata.
 * @returns SEO state and actions.
 */
export function useAdminProductSeo(productId: number, enabled = true) {
  const [seo, setSeo] = useState<ProductSeoMetadata | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  /**
   * Loads SEO metadata only when the user has read permission.
   */
  useEffect(() => {
    if (!enabled) {
      return;
    }

    let cancelled = false;

    getProductSeo(productId)
      .then((data) => {
        if (cancelled) return;

        setSeo(data);
        setError(null);
      })
      .catch((err: unknown) => {
        if (cancelled) return;

        setError(
          err instanceof Error
            ? err.message
            : "دریافت اطلاعات SEO محصول ناموفق بود.",
        );
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [productId, enabled]);

  /**
   * Updates a single SEO field in local state.
   *
   * @param field - SEO property to update.
   * @param value - New property value.
   */
  const updateField = useCallback(
    <K extends keyof UpdateProductSeoPayload>(
      field: K,
      value: UpdateProductSeoPayload[K],
    ) => {
      setSeo((current) =>
        current
          ? {
              ...current,
              [field]: value,
            }
          : current,
      );

      setNotice(null);
    },
    [],
  );

  /**
   * Persists the current SEO metadata.
   *
   * @returns Updated SEO metadata or null when saving fails.
   */
  const save = useCallback(async () => {
    if (!enabled || !seo) return null;

    setIsSaving(true);
    setError(null);
    setNotice(null);

    try {
      const { entityType: _entityType, entityId: _entityId, ...payload } = seo;

      const updatedSeo = await updateProductSeo(productId, payload);

      setSeo(updatedSeo);
      setNotice("اطلاعات SEO با موفقیت ذخیره شد.");

      return updatedSeo;
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "ذخیره اطلاعات SEO ناموفق بود.",
      );

      return null;
    } finally {
      setIsSaving(false);
    }
  }, [enabled, productId, seo]);

  return {
    seo,
    isLoading: enabled && isLoading,
    isSaving,
    error,
    notice,
    updateField,
    save,
  };
}
