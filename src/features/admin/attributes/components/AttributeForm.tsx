"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import {
  createAdminAttribute,
  createAdminAttributeValue,
  deleteAdminAttributeValue,
  getAdminAttribute,
  updateAdminAttribute,
  updateAdminAttributeValue,
} from "../api/attributes.api";

import type { AttributeType, AdminAttribute } from "../types/attribute.types";
import type { MockAdminAttribute } from "../types/attribute.mock.types";
import type { MockAttributeType } from "../types/attribute.mock.types";

import AttributeBasicInfoSection from "./attribute-form/AttributeBasicInfoSection";
import AttributeValuesSection from "./attribute-form/AttributeValuesSection";
import AttributeSettingsSection from "./attribute-form/AttributeSettingsSection";
import AttributePreview from "./attribute-form/AttributePreview";
import AttributeFormActions from "./attribute-form/AttributeFormActions";
import AttributeFormNotice from "./attribute-form/AttributeFormNotice";
import type { AttributeFormValues } from "./attribute-form/attribute-form.types";

/**
 * Props accepted by the attribute form.
 */
type AttributeFormProps = {
  /** ID of the existing attribute loaded from the backend. */
  attributeId?: number;

  /** Existing mock attribute used by the current presentation layer. */
  initialAttribute?: MockAdminAttribute;
};

const ATTRIBUTE_TYPE_MAP: Record<MockAttributeType, AttributeType> = {
  text: "TEXT",
  number: "NUMBER",
  boolean: "BOOLEAN",
  color: "COLOR",
  select: "SELECT",
  multiselect: "MULTI_SELECT",
};

/**
 * Maps backend attribute types to the admin form presentation types.
 */
const FORM_ATTRIBUTE_TYPE_MAP: Record<AttributeType, MockAttributeType> = {
  TEXT: "text",
  NUMBER: "number",
  BOOLEAN: "boolean",
  COLOR: "color",
  SELECT: "select",
  MULTI_SELECT: "multiselect",
};

/**
 * Converts an API attribute into the values expected by the form.
 *
 * @param attribute - Attribute returned by the backend.
 * @returns Form-compatible attribute values.
 */
function mapAttributeToFormValues(
  attribute: AdminAttribute,
): AttributeFormValues {
  return {
    name: attribute.name,
    slug: attribute.slug,
    type: FORM_ATTRIBUTE_TYPE_MAP[attribute.type],
    scope: attribute.scope,
    values: attribute.values.map((item) => item.value),
    isFilterable: attribute.filterable,
    isRequired: false,
    status: attribute.active ? "active" : "inactive",
  };
}

/**
 * Renders the attribute creation and editing form.
 *
 * Attribute creation is connected to the administrative API.
 * Editing remains separate until its update workflow is implemented.
 *
 * @param props - Optional attribute data for edit mode.
 * @returns The complete attribute form.
 */
export default function AttributeForm({
  attributeId,
  initialAttribute,
}: AttributeFormProps) {
  const router = useRouter();
  const isEditing = Boolean(attributeId || initialAttribute);

  const [values, setValues] = useState<AttributeFormValues>({
    name: initialAttribute?.name ?? "",
    slug: initialAttribute?.slug ?? "",
    type: initialAttribute?.type ?? "text",
    scope: "PRODUCT",
    values: initialAttribute?.values ?? [],
    isFilterable: initialAttribute?.isFilterable ?? false,
    isRequired: initialAttribute?.isRequired ?? false,
    status: initialAttribute?.status ?? "active",
  });

  const [originalAttribute, setOriginalAttribute] =
    useState<AdminAttribute | null>(null);
  const [newValue, setNewValue] = useState("");
  const [notice, setNotice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(Boolean(attributeId));

  /**
   * Loads the selected attribute and initializes the form.
   */
  useEffect(() => {
    if (!attributeId) return;

    let isActive = true;

    const loadAttribute = async (): Promise<void> => {
      setIsLoading(true);
      setNotice("");

      try {
        const attribute = await getAdminAttribute(attributeId);

        if (isActive) {
          setOriginalAttribute(attribute);
          setValues(mapAttributeToFormValues(attribute));
        }
      } catch (requestError) {
        if (isActive) {
          setNotice(
            requestError instanceof Error
              ? requestError.message
              : "دریافت اطلاعات ویژگی با خطا مواجه شد.",
          );
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    void loadAttribute();

    return () => {
      isActive = false;
    };
  }, [attributeId]);

  /**
   * Updates a single form field while preserving the remaining values.
   *
   * @param field - Name of the field to update.
   * @param value - New value assigned to the field.
   * @returns Nothing.
   */
  const updateField = <K extends keyof AttributeFormValues>(
    field: K,
    value: AttributeFormValues[K],
  ): void => {
    setValues((current) => ({
      ...current,
      [field]: value,
    }));
  };

  /**
   * Determines whether the selected type supports selectable values.
   *
   * @returns True when the attribute type supports predefined values.
   */
  const hasOptions =
    values.type === "select" ||
    values.type === "multiselect" ||
    values.type === "color";

  /**
   * Adds a non-empty, unique value to the selectable values list.
   *
   * @returns Nothing.
   */
  const addValue = (): void => {
    const value = newValue.trim();

    if (!value || values.values.includes(value)) return;

    updateField("values", [...values.values, value]);
    setNewValue("");
  };

  /**
   * Removes a value from the selectable values list.
   *
   * @param valueToRemove - Value that should be removed.
   * @returns Nothing.
   */
  const removeValue = (valueToRemove: string): void => {
    updateField(
      "values",
      values.values.filter((value) => value !== valueToRemove),
    );
  };

  /**
   * Updates a persisted selectable value without changing its identity.
   *
   * @param valueId - ID of the value being edited.
   * @param nextValue - New display value.
   * @returns Promise resolved after the backend update.
   */
  const handleUpdatePersistedValue = async (
    valueId: number,
    nextValue: string,
  ): Promise<void> => {
    if (!attributeId) {
      throw new Error("شناسه ویژگی معتبر نیست.");
    }

    const updatedValue = await updateAdminAttributeValue(attributeId, valueId, {
      value: nextValue,
    });

    setValues((current) => ({
      ...current,
      values: current.values.map((value) => {
        const previousValue = originalAttribute?.values.find(
          (item) => item.id === valueId,
        )?.value;

        return value === previousValue ? updatedValue.value : value;
      }),
    }));

    setOriginalAttribute((current) => {
      if (!current) return current;

      return {
        ...current,
        values: current.values.map((item) =>
          item.id === valueId ? updatedValue : item,
        ),
      };
    });
  };

  /**
   * Updates the attribute type and clears options for unsupported types.
   *
   * @param type - Newly selected attribute type.
   * @returns Nothing.
   */
  const handleTypeChange = (type: MockAttributeType): void => {
    updateField("type", type);

    if (type !== "select" && type !== "multiselect" && type !== "color") {
      updateField("values", []);
    }
  };

  /**
   * Validates and submits a new attribute to the backend.
   *
   * Selectable values are created after the parent attribute is created.
   *
   * @param event - Form submission event.
   * @returns Promise resolved after submission finishes.
   */

  /**
   * Creates a new attribute or updates an existing attribute.
   *
   * Existing selectable values are reconciled with the submitted form:
   * removed values are deleted and new values are created.
   *
   * @param event - Form submission event.
   * @returns Promise resolved after submission finishes.
   */
  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> => {
    event.preventDefault();

    if (hasOptions && values.values.length === 0) {
      setNotice("برای این نوع ویژگی، حداقل یک مقدار تعریف کن.");
      return;
    }

    if (isEditing && (!attributeId || !originalAttribute)) {
      setNotice(
        "اطلاعات اولیه ویژگی در دسترس نیست. صفحه را دوباره بارگذاری کن.",
      );
      return;
    }

    setIsSubmitting(true);
    setNotice("");

    try {
      const payload = {
        name: values.name.trim(),
        slug: values.slug.trim(),
        type: ATTRIBUTE_TYPE_MAP[values.type],
        scope: values.scope,
        filterable: values.isFilterable,
        searchable: false,
        sortOrder: originalAttribute?.sortOrder ?? 0,
        active: values.status === "active",
      };

      if (isEditing && attributeId && originalAttribute) {
        await updateAdminAttribute(attributeId, payload);

        const removedValues = originalAttribute.values.filter(
          (item) => !values.values.includes(item.value),
        );

        const addedValues = values.values.filter(
          (value) =>
            !originalAttribute.values.some((item) => item.value === value),
        );

        for (const item of removedValues) {
          await deleteAdminAttributeValue(attributeId, item.id);
        }

        for (const [index, value] of addedValues.entries()) {
          await createAdminAttributeValue(attributeId, {
            value,
            sortOrder: originalAttribute.values.length + index,
          });
        }
      } else {
        const attribute = await createAdminAttribute(payload);

        for (const [index, value] of values.values.entries()) {
          await createAdminAttributeValue(attribute.id, {
            value,
            sortOrder: index,
          });
        }
      }

      router.push("/admin/attributes");
      router.refresh();
    } catch (requestError) {
      const errorMessage =
        requestError instanceof Error
          ? requestError.message
          : isEditing
            ? "به‌روزرسانی ویژگی با خطا مواجه شد."
            : "ثبت ویژگی با خطا مواجه شد.";

      if (isEditing && attributeId) {
        try {
          // Reload the attribute to recover from partially completed operations.
          const latestAttribute = await getAdminAttribute(attributeId);

          setOriginalAttribute(latestAttribute);

          // Synchronize persisted values while preserving other unsaved form fields.
          setValues((current) => ({
            ...current,
            values: latestAttribute.values.map((item) => item.value),
          }));

          setNotice(
            `${errorMessage} اطلاعات مقادیر از سرور مجدداً دریافت شد. تغییرات را بررسی و دوباره تلاش کن.`,
          );
        } catch {
          setNotice(
            `${errorMessage} همچنین دریافت مجدد اطلاعات ویژگی ناموفق بود. لطفاً صفحه را دوباره بارگذاری کن.`,
          );
        }
      } else {
        setNotice(errorMessage);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  /**
   * Deletes a persisted selectable value after the backend confirms
   * that it is not referenced by any product or variant.
   *
   * @param valueId - ID of the value to delete.
   * @returns Promise resolved after the deletion finishes.
   */
  const handleDeletePersistedValue = async (valueId: number): Promise<void> => {
    if (!attributeId) {
      throw new Error("شناسه ویژگی معتبر نیست.");
    }

    await deleteAdminAttributeValue(attributeId, valueId);

    const deletedValue = originalAttribute?.values.find(
      (item) => item.id === valueId,
    );

    setValues((current) => ({
      ...current,
      values: deletedValue
        ? current.values.filter((value) => value !== deletedValue.value)
        : current.values,
    }));

    setOriginalAttribute((current) => {
      if (!current) return current;

      return {
        ...current,
        values: current.values.filter((item) => item.id !== valueId),
      };
    });
  };

  if (isLoading) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
        در حال دریافت اطلاعات ویژگی...
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <Link
          href="/admin/attributes"
          className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-[#123f35]"
        >
          <ArrowRight size={16} />
          بازگشت به ویژگی‌ها
        </Link>

        <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
          {isEditing ? "ویرایش ویژگی" : "افزودن ویژگی جدید"}
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          مشخصات قابل ثبت برای محصولات را تعریف کن.
        </p>
      </div>

      <AttributeFormNotice message={notice} onDismiss={() => setNotice("")} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <AttributeBasicInfoSection
            name={values.name}
            slug={values.slug}
            type={values.type}
            scope={values.scope}
            onNameChange={(value) => updateField("name", value)}
            onSlugChange={(value) => updateField("slug", value)}
            onTypeChange={handleTypeChange}
            onScopeChange={(value) => updateField("scope", value)}
          />

          {hasOptions && (
            <AttributeValuesSection
              values={values.values}
              newValue={newValue}
              onNewValueChange={setNewValue}
              onAddValue={addValue}
              onRemoveValue={removeValue}
              persistedValues={originalAttribute?.values ?? []}
              onUpdatePersistedValue={handleUpdatePersistedValue}
              onDeletePersistedValue={handleDeletePersistedValue}
            />
          )}
        </div>

        <div className="space-y-6">
          <AttributeSettingsSection
            isFilterable={values.isFilterable}
            isRequired={values.isRequired}
            status={values.status}
            onFilterableChange={(checked) =>
              updateField("isFilterable", checked)
            }
            onRequiredChange={(checked) => updateField("isRequired", checked)}
            onStatusChange={(status) => updateField("status", status)}
          />

          <AttributePreview
            name={values.name}
            type={values.type}
            values={values.values}
          />

          <AttributeFormActions
            isEditing={isEditing}
            isSubmitting={isSubmitting}
          />
        </div>
      </div>
    </form>
  );
}
