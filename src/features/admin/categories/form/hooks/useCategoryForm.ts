"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import {
  createAdminCategory,
  getAdminCategories,
  getAdminCategory,
  updateAdminCategory,
} from "../../api/categories.api";

import {
  buildCategoryPayload,
  createEmptyValues,
  getSelectableParents,
  mapCategory,
  mapLegacyCategory,
} from "../utils/category-form.utils";

import type {
  CategoryFormProps,
  CategoryFormValues,
  UseCategoryFormReturn,
} from "../types/category-form.types";

import type { AdminCategoryApi } from "../../types/category.types";

/**
 * Manages category form state, API requests and submission.
 *
 * @param props - Category identifier or legacy initial category.
 * @returns Category form state and actions.
 */
export function useCategoryForm({
  categoryId,
  initialCategory,
}: CategoryFormProps = {}): UseCategoryFormReturn {
  const router = useRouter();

  const isEditing = Boolean(categoryId || initialCategory);

  const parsedCategoryId = useMemo(() => {
    const rawId = categoryId ?? initialCategory?.id;

    if (!rawId) return undefined;

    const id = Number(rawId);

    return Number.isSafeInteger(id) && id > 0 ? id : undefined;
  }, [categoryId, initialCategory?.id]);

  const [values, setValues] = useState<CategoryFormValues>(() =>
    initialCategory ? mapLegacyCategory(initialCategory) : createEmptyValues(),
  );

  const [categories, setCategories] = useState<AdminCategoryApi[]>([]);

  const [loading, setLoading] = useState(Boolean(categoryId));
  const [loadingParents, setLoadingParents] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  /**
   * Prevents concurrent form submissions.
   */
  const submissionLockRef = useRef(false);

  /**
   * Loads available categories and, in edit mode, the selected category.
   *
   * A cleanup flag prevents state updates after unmounting or
   * changing the category identifier.
   */
  useEffect(() => {
    let cancelled = false;

    async function loadForm() {
      setLoadingParents(true);
      setLoadFailed(false);
      setError("");

      if (categoryId || reloadKey > 0) {
        setLoading(true);
      }

      try {
        if (categoryId && !parsedCategoryId) {
          throw new Error("شناسه دسته‌بندی معتبر نیست.");
        }

        const [categoryList, selectedCategory] = await Promise.all([
          getAdminCategories(),
          categoryId && parsedCategoryId
            ? getAdminCategory(parsedCategoryId)
            : Promise.resolve(null),
        ]);

        if (cancelled) return;

        setCategories(categoryList);

        if (selectedCategory) {
          setValues(mapCategory(selectedCategory));
        } else if (!initialCategory) {
          setValues(createEmptyValues());
        }
      } catch (loadError) {
        if (cancelled) return;

        setLoadFailed(true);

        setError(
          loadError instanceof Error
            ? loadError.message
            : "دریافت اطلاعات دسته‌بندی با خطا مواجه شد.",
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
          setLoadingParents(false);
        }
      }
    }

    void loadForm();

    return () => {
      cancelled = true;
    };
  }, [categoryId, parsedCategoryId, initialCategory, reloadKey]);

  /**
   * Returns active categories that can be selected as parents.
   */
  const activeParents = useMemo(
    () => getSelectableParents(categories, parsedCategoryId),
    [categories, parsedCategoryId],
  );

  /**
   * Updates one top-level category form field.
   *
   * @param field - Form property to update.
   * @param value - New field value.
   */
  const updateField = useCallback(
    <K extends keyof CategoryFormValues>(
      field: K,
      value: CategoryFormValues[K],
    ) => {
      setValues((current) => ({
        ...current,
        [field]: value,
      }));
    },
    [],
  );

  /**
   * Retries loading category data after a failed request.
   */
  const retryLoad = useCallback(() => {
    setError("");
    setLoadFailed(false);
    setLoading(true);
    setReloadKey((current) => current + 1);
  }, []);

  /**
   * Creates or updates a category using the admin API.
   *
   * @param event - Submitted form event.
   */
  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();

    // Prevent concurrent submissions.
    if (submissionLockRef.current || saving) {
      return;
    }

    setError("");
    setSuccess("");

    // Validate category name.
    const name = values.title.trim();

    if (!name) {
      setError("نام دسته‌بندی را وارد کن.");
      return;
    }

    if (name.length > 200) {
      setError("نام دسته‌بندی نمی‌تواند بیشتر از ۲۰۰ کاراکتر باشد.");
      return;
    }

    // Validate slug.
    const slug = values.slug.trim();

    if (slug.length > 220) {
      setError("اسلاگ دسته‌بندی نمی‌تواند بیشتر از ۲۲۰ کاراکتر باشد.");
      return;
    }

    // Validate image length.
    if (values.image.trim().length > 500) {
      setError("آدرس تصویر نمی‌تواند بیشتر از ۵۰۰ کاراکتر باشد.");
      return;
    }

    // Validate category ID in edit mode.
    if (isEditing && !parsedCategoryId) {
      setError(
        "شناسه دسته‌بندی معتبر نیست. صفحه ویرایش باید با شناسه واقعی API باز شود.",
      );
      return;
    }

    submissionLockRef.current = true;
    setSaving(true);

    try {
      const payload = buildCategoryPayload(values);

      if (isEditing && parsedCategoryId) {
        await updateAdminCategory(parsedCategoryId, payload);
        setSuccess("دسته‌بندی با موفقیت به‌روزرسانی شد.");
      } else {
        await createAdminCategory(payload);
        setSuccess("دسته‌بندی با موفقیت ایجاد شد.");
      }

      router.push("/admin/categories");
      router.refresh();
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "ذخیره دسته‌بندی با خطا مواجه شد.",
      );
    } finally {
      submissionLockRef.current = false;
      setSaving(false);
    }
  }

  return {
    values,
    activeParents,

    loading,
    loadingParents,
    loadFailed,
    retryLoad,
    saving,

    error,
    success,
    isEditing,

    updateField,
    setError,

    handleSubmit,
  };
}
