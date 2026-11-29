"use client";

import { useCallback, useEffect, useState } from "react";

import {
  createAdminProductRelation,
  deleteAdminProductRelation,
  getAdminProductRelations,
  updateAdminProductRelation,
} from "../api/product-relations.api";

import type {
  AdminProductRelation,
  CreateProductRelationPayload,
  UpdateProductRelationPayload,
} from "../api/product-relations.api";

/**
 * Manages all administrative relationships belonging to one product.
 *
 * Handles loading, creating, updating and deleting relationships.
 * Keeps API communication and mutation state outside UI components.
 *
 * @param productId - Source product identifier.
 * @returns Relationship data, loading state and action handlers.
 */
export default function useAdminProductRelations(productId: number) {
  const [relations, setRelations] = useState<AdminProductRelation[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [isMutating, setIsMutating] = useState(false);

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  /**
   * Loads all outgoing relationships belonging to the current product.
   *
   * State updates happen after the asynchronous request resolves,
   * avoiding synchronous state updates inside React effects.
   */
  const loadRelations = useCallback(async () => {
    try {
      const response = await getAdminProductRelations(productId);

      setRelations(response.items ?? []);
      setError("");
    } catch (requestError) {
      setRelations([]);

      setError(
        requestError instanceof Error
          ? requestError.message
          : "دریافت روابط محصولات با خطا مواجه شد",
      );
    } finally {
      setIsLoading(false);
    }
  }, [productId]);

  /**
   * Loads relationships when the source product changes.
   *
   * Promise callbacks handle asynchronous state updates,
   * avoiding synchronous state updates inside the effect body.
   */
  useEffect(() => {
    let cancelled = false;

    getAdminProductRelations(productId)
      .then((response) => {
        if (cancelled) return;

        setRelations(response.items ?? []);
        setError("");
      })
      .catch((requestError: unknown) => {
        if (cancelled) return;

        setRelations([]);

        setError(
          requestError instanceof Error
            ? requestError.message
            : "دریافت روابط محصولات با خطا مواجه شد",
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
  }, [productId]);

  /**
   * Creates a new relationship and refreshes the relationship list.
   *
   * @param payload - Target product, relationship type and sort order.
   * @returns Created relationship or null when the request fails.
   */
  const createRelation = useCallback(
    async (
      payload: CreateProductRelationPayload,
    ): Promise<AdminProductRelation | null> => {
      if (isMutating) {
        return null;
      }

      setIsMutating(true);
      setError("");
      setNotice("");

      try {
        const createdRelation = await createAdminProductRelation(
          productId,
          payload,
        );

        await loadRelations();

        setNotice("رابطه محصول با موفقیت ایجاد شد.");

        return createdRelation;
      } catch (requestError) {
        setError(
          requestError instanceof Error
            ? requestError.message
            : "ایجاد رابطه محصول با خطا مواجه شد",
        );

        return null;
      } finally {
        setIsMutating(false);
      }
    },
    [productId, isMutating, loadRelations],
  );

  /**
   * Updates an existing relationship and refreshes the list.
   *
   * @param relationId - Relationship identifier.
   * @param payload - Updated relationship fields.
   * @returns Updated relationship or null when the request fails.
   */
  const updateRelation = useCallback(
    async (
      relationId: number,
      payload: UpdateProductRelationPayload,
    ): Promise<AdminProductRelation | null> => {
      if (isMutating) {
        return null;
      }

      setIsMutating(true);
      setError("");
      setNotice("");

      try {
        const updatedRelation = await updateAdminProductRelation(
          productId,
          relationId,
          payload,
        );

        await loadRelations();

        setNotice("رابطه محصول با موفقیت ویرایش شد.");

        return updatedRelation;
      } catch (requestError) {
        setError(
          requestError instanceof Error
            ? requestError.message
            : "ویرایش رابطه محصول با خطا مواجه شد",
        );

        return null;
      } finally {
        setIsMutating(false);
      }
    },
    [productId, isMutating, loadRelations],
  );

  /**
   * Deletes an existing relationship and refreshes the list.
   *
   * @param relationId - Relationship identifier.
   * @returns Whether the deletion succeeded.
   */
  const deleteRelation = useCallback(
    async (relationId: number): Promise<boolean> => {
      if (isMutating) {
        return false;
      }

      setIsMutating(true);
      setError("");
      setNotice("");

      try {
        await deleteAdminProductRelation(productId, relationId);

        await loadRelations();

        setNotice("رابطه محصول با موفقیت حذف شد.");

        return true;
      } catch (requestError) {
        setError(
          requestError instanceof Error
            ? requestError.message
            : "حذف رابطه محصول با خطا مواجه شد",
        );

        return false;
      } finally {
        setIsMutating(false);
      }
    },
    [productId, isMutating, loadRelations],
  );

  /**
   * Clears the success notification.
   */
  const dismissNotice = useCallback(() => {
    setNotice("");
  }, []);

  /**
   * Clears the error notification.
   */
  const dismissError = useCallback(() => {
    setError("");
  }, []);

  return {
    relations,

    isLoading,
    isMutating,

    error,
    notice,

    loadRelations,
    createRelation,
    updateRelation,
    deleteRelation,

    dismissNotice,
    dismissError,
  };
}
