import type {
  AdminCategory,
  AdminCategoryApi,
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
export function mapCategory(category: AdminCategoryApi): CategoryFormValues {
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
 */
export function buildCategoryPayload(values: CategoryFormValues) {
  return {
    name: values.title.trim(),
    slug: values.slug.trim() || undefined,
    description: values.description.trim() || null,
    image: values.image.trim() || null,
    parentId: values.parentId ? Number(values.parentId) : null,
    active: values.status === "active",
  };
}

/**
 * Returns categories that can safely be selected as a parent.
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
  if (!currentCategoryId) {
    return categories.filter((category) => category.active);
  }

  const excludedIds = new Set<number>([currentCategoryId]);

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

  return categories.filter(
    (category) => category.active && !excludedIds.has(category.id),
  );
}
