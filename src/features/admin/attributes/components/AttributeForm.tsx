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

import type {
  AttributeType,
  AdminAttribute,
  AttributeScope,
} from "../types/attribute.types";
import type {
  MockAdminAttribute,
  MockAttributeType,
} from "../types/attribute.mock.types";

import { useAdminPermission } from "@/features/admin/contexts/AdminPermissionsContext";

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
    status: attribute.active ? "active" : "inactive",
  };
}

/**
 * Renders the attribute creation and editing form.
 *
 * Each attribute and attribute-value operation is guarded by its
 * corresponding permission before the API request is executed.
 *
 * @param props - Optional attribute data for edit mode.
 * @returns The complete attribute form.
 */
export default function AttributeForm({
  attributeId,
  initialAttribute,
}: AttributeFormProps) {
  const router = useRouter();

  const canCreateAttribute = useAdminPermission("attributes.create");
  const canUpdateAttribute = useAdminPermission("attributes.update");
  const canCreateValue = useAdminPermission("attributes.create");
  const canUpdateValue = useAdminPermission("attributes.update");
  const canDeleteValue = useAdminPermission("attributes.delete");

  const [values, setValues] = useState<AttributeFormValues>({
    name: initialAttribute?.name ?? "",
    slug: initialAttribute?.slug ?? "",
    type: initialAttribute?.type ?? "text",
    scope: "PRODUCT",
    values: initialAttribute?.values ?? [],
    isFilterable: initialAttribute?.isFilterable ?? false,
    status: initialAttribute?.status ?? "active",
  });

  const [originalAttribute, setOriginalAttribute] =
    useState<AdminAttribute | null>(null);

  /** ID of an attribute created during the current form session. */
  const [createdAttributeId, setCreatedAttributeId] = useState<number | null>(
    null,
  );

  /** Effective ID for both existing and newly created attributes. */
  const initialAttributeId = initialAttribute?.id
    ? Number(initialAttribute.id)
    : null;

  const effectiveAttributeId =
    attributeId ??
    (initialAttributeId !== null && Number.isFinite(initialAttributeId)
      ? initialAttributeId
      : null) ??
    createdAttributeId;

  const [newValue, setNewValue] = useState("");
  const [notice, setNotice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(Boolean(attributeId));

  const isEditing = Boolean(
    attributeId || initialAttribute || createdAttributeId,
  );

  const isExistingAttribute = Boolean(attributeId || initialAttribute);

  const canSubmit = isExistingAttribute
    ? canUpdateAttribute
    : canCreateAttribute;

  /**
   * Loads the selected attribute and initializes the form.
   */
  useEffect(() => {
    if (!attributeId) return;

    let isActive = true;

    const loadAttribute = async (): Promise<void> => {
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
    if (!canCreateValue) {
      setNotice("مجوز افزودن مقدار جدید را نداری.");
      return;
    }

    const value = newValue.trim();

    if (!value || values.values.includes(value)) return;

    updateField("values", [...values.values, value]);
    setNewValue("");
  };

  /**
   * Removes a value from the selectable values list.
   *
   * Persisted values require the delete permission.
   * Unsaved local values can be removed without an API permission.
   *
   * @param valueToRemove - Value that should be removed.
   * @returns Nothing.
   */
  const removeValue = (valueToRemove: string): void => {
    const persistedValue = originalAttribute?.values.find(
      (item) => item.value === valueToRemove,
    );

    if (persistedValue && !canDeleteValue) {
      setNotice("مجوز حذف مقدار ذخیره‌شده را نداری.");
      return;
    }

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
    if (!canUpdateValue) {
      throw new Error("مجوز ویرایش مقدار ویژگی را نداری.");
    }

    if (!effectiveAttributeId) {
      throw new Error("شناسه ویژگی معتبر نیست.");
    }

    const updatedValue = await updateAdminAttributeValue(
      effectiveAttributeId,
      valueId,
      {
        value: nextValue,
      },
    );

    const previousValue = originalAttribute?.values.find(
      (item) => item.id === valueId,
    )?.value;

    setValues((current) => ({
      ...current,
      values: current.values.map((value) =>
        value === previousValue ? updatedValue.value : value,
      ),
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
   * Updates the attribute type while enforcing scope compatibility.
   *
   * Persisted selectable values must not be discarded when changing
   * to a type that does not support predefined values.
   *
   * @param type - Newly selected attribute type.
   * @returns Nothing.
   */
  const handleTypeChange = (type: MockAttributeType): void => {
    const supportsOptions =
      type === "select" || type === "multiselect" || type === "color";

    if (values.scope === "VARIANT" && !supportsOptions) {
      setNotice(
        "ویژگی‌های تنوع محصول فقط می‌توانند از نوع انتخابی، چندانتخابی یا رنگ باشند.",
      );
      return;
    }

    if (!supportsOptions && (originalAttribute?.values.length ?? 0) > 0) {
      setNotice(
        "ابتدا مقادیر ذخیره‌شده این ویژگی را حذف کن. اگر مقداری در محصول یا تنوع استفاده شده باشد، امکان حذف آن وجود ندارد.",
      );
      return;
    }

    setNotice("");
    updateField("type", type);

    if (!supportsOptions) {
      updateField("values", []);
    }
  };

  /**
   * Updates the attribute scope while enforcing type compatibility.
   *
   * @param scope - Newly selected attribute scope.
   * @returns Nothing.
   */
  const handleScopeChange = (scope: AttributeScope): void => {
    const supportsVariantScope =
      values.type === "select" ||
      values.type === "multiselect" ||
      values.type === "color";

    if (scope === "VARIANT" && !supportsVariantScope) {
      setNotice(
        "برای استفاده از ویژگی در تنوع محصول، ابتدا نوع آن را به انتخابی، چندانتخابی یا رنگ تغییر بده.",
      );
      return;
    }

    setNotice("");
    updateField("scope", scope);
  };

  /**
   * Creates a new attribute or updates an existing attribute.
   *
   * Selectable values are synchronized with the backend using their
   * individual create, update, and delete permissions.
   *
   * @param event - Form submission event.
   * @returns Promise resolved after submission finishes.
   */
  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> => {
    event.preventDefault();

    if (!canSubmit) {
      setNotice(
        isEditing
          ? "مجوز ویرایش ویژگی را نداری."
          : "مجوز ایجاد ویژگی را نداری.",
      );
      return;
    }

    if (hasOptions && values.values.length === 0) {
      setNotice("برای این نوع ویژگی، حداقل یک مقدار تعریف کن.");
      return;
    }

    if (isEditing && (!effectiveAttributeId || !originalAttribute)) {
      setNotice(
        "اطلاعات اولیه ویژگی در دسترس نیست. صفحه را دوباره بارگذاری کن.",
      );
      return;
    }

    if (isEditing && originalAttribute) {
      const removedValues = originalAttribute.values.filter(
        (item) => !values.values.includes(item.value),
      );

      const addedValues = values.values.filter(
        (value) =>
          !originalAttribute.values.some((item) => item.value === value),
      );

      if (removedValues.length > 0 && !canDeleteValue) {
        setNotice(
          "برای حذف مقادیر ذخیره‌شده، مجوز attributes.delete لازم است.",
        );
        return;
      }

      if (addedValues.length > 0 && !canCreateValue) {
        setNotice("برای افزودن مقادیر جدید، مجوز attributes.create لازم است.");
        return;
      }
    } else if (values.values.length > 0 && !canCreateValue) {
      setNotice("برای ایجاد مقادیر ویژگی، مجوز attributes.create لازم است.");
      return;
    }

    setIsSubmitting(true);
    setNotice("");

    let submittedAttributeId = effectiveAttributeId;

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

      if (isExistingAttribute && effectiveAttributeId && originalAttribute) {
        await updateAdminAttribute(effectiveAttributeId, payload);

        const removedValues = originalAttribute.values.filter(
          (item) => !values.values.includes(item.value),
        );

        const addedValues = values.values.filter(
          (value) =>
            !originalAttribute.values.some((item) => item.value === value),
        );

        for (const item of removedValues) {
          await deleteAdminAttributeValue(effectiveAttributeId, item.id);
        }

        for (const value of addedValues) {
          await createAdminAttributeValue(effectiveAttributeId, {
            value,
            sortOrder: values.values.indexOf(value),
          });
        }
      } else if (createdAttributeId && originalAttribute) {
        const hasAttributeChanges =
          originalAttribute.name !== payload.name ||
          originalAttribute.slug !== payload.slug ||
          originalAttribute.type !== payload.type ||
          originalAttribute.scope !== payload.scope ||
          originalAttribute.filterable !== payload.filterable ||
          originalAttribute.active !== payload.active;

        if (hasAttributeChanges) {
          if (!canUpdateAttribute) {
            throw new Error(
              "ویژگی قبلاً ایجاد شده است. برای ذخیره تغییرات مشخصات آن، مجوز attributes.update لازم است. در صورت نداشتن این مجوز، صفحه را دوباره بارگذاری کن.",
            );
          }

          await updateAdminAttribute(createdAttributeId, payload);
        }

        const removedValues = originalAttribute.values.filter(
          (item) => !values.values.includes(item.value),
        );

        const addedValues = values.values.filter(
          (value) =>
            !originalAttribute.values.some((item) => item.value === value),
        );

        for (const item of removedValues) {
          await deleteAdminAttributeValue(createdAttributeId, item.id);
        }

        for (const value of addedValues) {
          await createAdminAttributeValue(createdAttributeId, {
            value,
            sortOrder: values.values.indexOf(value),
          });
        }
      } else {
        const attribute = await createAdminAttribute(payload);

        submittedAttributeId = attribute.id;
        setCreatedAttributeId(attribute.id);
        setOriginalAttribute(attribute);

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

      if (submittedAttributeId) {
        try {
          const latestAttribute = await getAdminAttribute(submittedAttributeId);

          setCreatedAttributeId(attributeId ? null : submittedAttributeId);
          setOriginalAttribute(latestAttribute);

          setNotice(
            `${errorMessage} اطلاعات ذخیره‌شده از سرور به‌روزرسانی شد. تغییرات را بررسی و دوباره تلاش کن.`,
          );
        } catch {
          setNotice(
            `${errorMessage} دریافت مجدد اطلاعات ویژگی ناموفق بود. لطفاً صفحه را دوباره بارگذاری کن.`,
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
    if (!canDeleteValue) {
      throw new Error("مجوز حذف مقدار ویژگی را نداری.");
    }

    if (!effectiveAttributeId) {
      throw new Error("شناسه ویژگی معتبر نیست.");
    }

    await deleteAdminAttributeValue(effectiveAttributeId, valueId);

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
            onScopeChange={handleScopeChange}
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
              canCreateValue={canCreateValue}
              canUpdateValue={canUpdateValue}
              canDeleteValue={canDeleteValue}
            />
          )}
        </div>

        <div className="space-y-6">
          <AttributeSettingsSection
            isFilterable={values.isFilterable}
            status={values.status}
            onFilterableChange={(checked) =>
              updateField("isFilterable", checked)
            }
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
            canSubmit={canSubmit}
          />
        </div>
      </div>
    </form>
  );
}
