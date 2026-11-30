import type { FormEvent } from "react";

import type { AdminCategory } from "../../types/category.types";
import type { AdminCategoryApi } from "../../types/category.types";

/**
 * Editable category form state.
 */
export type CategoryFormValues = {
  title: string;
  slug: string;
  description: string;
  parentId: string;
  status: "active" | "inactive";
  image: string;
};

/**
 * Props accepted by the category form.
 */
export type CategoryFormProps = {
  categoryId?: string;
  initialCategory?: AdminCategory;
  mediaBaseUrl?: string;
};

/**
 * Generic field update handler for category form values.
 */
export type UpdateCategoryFormField = <K extends keyof CategoryFormValues>(
  field: K,
  value: CategoryFormValues[K],
) => void;

/**
 * State and actions exposed by the category form hook.
 */
export type UseCategoryFormReturn = {
  values: CategoryFormValues;
  activeParents: AdminCategoryApi[];

  loading: boolean;
  loadingParents: boolean;
  loadFailed: boolean;
  retryLoad: () => void;
  saving: boolean;

  error: string;
  success: string;
  isEditing: boolean;

  updateField: UpdateCategoryFormField;
  setError: (message: string) => void;

  handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
};
