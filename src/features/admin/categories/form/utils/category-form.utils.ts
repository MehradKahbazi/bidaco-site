import type {
  AdminCategory,
  AdminCategoryApi,
  AdminCategoryDetailApi,
} from "../../types/category.types";

import type { CategoryFormValues } from "../types/category-form.types";

/**
 * Creates the initial state for a new category.
 *
 * @returns Empty category form values.
 */
export function createEmptyValues(): CategoryFormValues {
  return {
    title: "",
    slug: "",
    description: "",
    parentId: "",
    status: "active",
    image: "",
  };
}

/**
 * Maps an API category to editable form values.
 *
 * @param category - Category returned by the admin API.
 * @returns Editable category form values.
 */
export function mapCategory(
  category: AdminCategoryDetailApi,
): CategoryFormValues {
  return {
    title: category.name ?? "",
    slug: category.slug ?? "",
    description: category.description ?? "",
    parentId: category.parentId != null ? String(category.parentId) : "",
    status: category.active ? "active" : "inactive",
    image: category.image ?? "",
  };
}

/**
 * Maps the legacy admin category view model to form values.
 *
 * This adapter keeps the existing edit page compatible while
 * the edit route is migrated from mock data to the admin API.
 *
 * @param category - Legacy admin category.
 * @returns Editable category form values.
 */
export function mapLegacyCategory(category: AdminCategory): CategoryFormValues {
  return {
    title: category.title ?? "",
    slug: category.slug ?? "",
    description: category.description ?? "",
    parentId: category.parentId ?? "",
    status: category.status ?? "active",
    image: category.image ?? "",
  };
}

/**
 * Builds the backend payload from the current form values.
 *
 * @param values - Current editable form values.
 * @returns Payload accepted by the category API.
 * @throws Error when the selected parent ID is invalid.
 */
export function buildCategoryPayload(values: CategoryFormValues) {
  const rawParentId = values.parentId.trim();

  let parentId: number | null = null;

  if (rawParentId) {
    parentId = Number(rawParentId);

    if (!Number.isSafeInteger(parentId) || parentId <= 0) {
      throw new Error("دسته‌بندی والد انتخاب‌شده معتبر نیست.");
    }
  }

  const slug = values.slug.trim();

  return {
    name: values.title.trim(),
    slug: slug || undefined,
    description: values.description.trim() || null,
    image: values.image.trim() || null,
    parentId,
    active: values.status === "active",
  };
}

/**
 * Returns categories that can be displayed in the parent selector.
 *
 * Only active categories are selectable. When editing a category,
 * its existing inactive parent remains visible so the administrator
 * can replace it without losing the current relationship context.
 *
 * The current category and all of its descendants are excluded
 * to prevent circular parent-child relationships.
 *
 * @param categories - All categories returned by the API.
 * @param currentCategoryId - Category being edited, if any.
 * @returns Categories available for parent selection.
 */
export function getSelectableParents(
  categories: AdminCategoryApi[],
  currentCategoryId?: number,
): AdminCategoryApi[] {
  const currentCategory = currentCategoryId
    ? categories.find((category) => category.id === currentCategoryId)
    : undefined;

  const existingParentId = currentCategory?.parentId ?? null;

  const excludedIds = new Set<number>();

  if (currentCategoryId) {
    excludedIds.add(currentCategoryId);

    let hasNewDescendant = true;

    while (hasNewDescendant) {
      hasNewDescendant = false;

      for (const category of categories) {
        if (
          category.parentId !== null &&
          excludedIds.has(category.parentId) &&
          !excludedIds.has(category.id)
        ) {
          excludedIds.add(category.id);
          hasNewDescendant = true;
        }
      }
    }
  }

  return categories.filter(
    (category) =>
      !excludedIds.has(category.id) &&
      (category.active || category.id === existingParentId),
  );
}
