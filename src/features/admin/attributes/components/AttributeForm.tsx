"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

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
  /** Existing attribute used to initialize edit mode. */
  initialAttribute?: MockAdminAttribute;
};

/**
 * Renders the attribute creation and editing form.
 *
 * Form state and validation are managed here, while individual sections
 * are delegated to smaller presentation components.
 *
 * @param props - Optional attribute data for edit mode.
 * @returns The complete attribute form.
 */
export default function AttributeForm({
  initialAttribute,
}: AttributeFormProps) {
  const isEditing = Boolean(initialAttribute);

  const [values, setValues] = useState<AttributeFormValues>({
    name: initialAttribute?.name ?? "",
    slug: initialAttribute?.slug ?? "",
    type: initialAttribute?.type ?? "text",
    values: initialAttribute?.values ?? [],
    isFilterable: initialAttribute?.isFilterable ?? false,
    isRequired: initialAttribute?.isRequired ?? false,
    status: initialAttribute?.status ?? "active",
  });

  const [newValue, setNewValue] = useState("");
  const [notice, setNotice] = useState("");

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
   * @returns True when the attribute type is select or multiselect.
   */
  const hasOptions = values.type === "select" || values.type === "multiselect";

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
   * Updates the attribute type and clears options for non-selectable types.
   *
   * @param type - Newly selected attribute type.
   * @returns Nothing.
   */
  const handleTypeChange = (type: MockAttributeType): void => {
    updateField("type", type);

    if (type === "text" || type === "number") {
      updateField("values", []);
    }
  };

  /**
   * Validates the form and displays the current mock submission feedback.
   *
   * @param event - Form submission event.
   * @returns Nothing.
   */
  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();

    if (hasOptions && values.values.length === 0) {
      setNotice("برای ویژگی انتخابی، حداقل یک مقدار تعریف کن.");
      return;
    }

    setNotice(
      isEditing
        ? "اطلاعات ویژگی بررسی شد. ذخیره‌سازی هنوز به API متصل نیست."
        : "ویژگی جدید بررسی شد. ذخیره‌سازی هنوز به API متصل نیست.",
    );
  };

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
            onNameChange={(value) => updateField("name", value)}
            onSlugChange={(value) => updateField("slug", value)}
            onTypeChange={handleTypeChange}
          />

          {hasOptions && (
            <AttributeValuesSection
              values={values.values}
              newValue={newValue}
              onNewValueChange={setNewValue}
              onAddValue={addValue}
              onRemoveValue={removeValue}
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

          <AttributeFormActions isEditing={isEditing} />
        </div>
      </div>
    </form>
  );
}
