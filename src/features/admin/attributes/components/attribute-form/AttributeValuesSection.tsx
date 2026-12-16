"use client";

import { useState } from "react";
import { Check, Pencil, Plus, X } from "lucide-react";

import type { AttributeValue } from "../../types/attribute.types";
import { ATTRIBUTE_INPUT_CLASS } from "./attribute-form.styles";

/**
 * Props accepted by the selectable values section.
 */
type AttributeValuesSectionProps = {
  /** Current selectable values. */
  values: string[];

  /** Values already persisted by the backend. */
  persistedValues: AttributeValue[];

  /** Value currently being entered. */
  newValue: string;

  /** Handles changes to the new value input. */
  onNewValueChange: (value: string) => void;

  /** Adds the current input to the selectable values. */
  onAddValue: () => void;

  /** Removes a value that has not yet been persisted. */
  onRemoveValue: (value: string) => void;

  /** Persists a direct update to an existing selectable value. */
  onUpdatePersistedValue: (valueId: number, nextValue: string) => Promise<void>;

  /** Deletes an existing selectable value through the backend. */
  onDeletePersistedValue: (valueId: number) => Promise<void>;

  /** Whether the user can create selectable values. */
  canCreateValue: boolean;

  /** Whether the user can update persisted selectable values. */
  canUpdateValue: boolean;

  /** Whether the user can delete persisted selectable values. */
  canDeleteValue: boolean;
};

/**
 * Renders the editor for selectable attribute values.
 *
 * Existing values can be edited or deleted according to their
 * individual permissions while unsaved values remain locally editable.
 *
 * @param props - Current values, permissions, and management handlers.
 * @returns The selectable values section.
 */
export default function AttributeValuesSection({
  values,
  persistedValues,
  newValue,
  onNewValueChange,
  onAddValue,
  onRemoveValue,
  onUpdatePersistedValue,
  onDeletePersistedValue,
  canCreateValue,
  canUpdateValue,
  canDeleteValue,
}: AttributeValuesSectionProps) {
  const [editingValueId, setEditingValueId] = useState<number | null>(null);
  const [editingValue, setEditingValue] = useState("");
  const [pendingDeleteId, setPendingDeleteId] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [actionError, setActionError] = useState("");

  /**
   * Starts editing a persisted value.
   *
   * @param value - Value selected for editing.
   * @returns Nothing.
   */
  const startEditing = (value: AttributeValue): void => {
    if (!canUpdateValue) return;

    setEditingValueId(value.id);
    setEditingValue(value.value);
    setPendingDeleteId(null);
    setActionError("");
  };

  /**
   * Cancels the current inline editing operation.
   *
   * @returns Nothing.
   */
  const cancelEditing = (): void => {
    setEditingValueId(null);
    setEditingValue("");
    setActionError("");
  };

  /**
   * Saves the edited value through the parent API handler.
   *
   * @returns Promise resolved after the update finishes.
   */
  const saveEditing = async (): Promise<void> => {
    if (!canUpdateValue) {
      setActionError("مجوز ویرایش مقدار ویژگی را نداری.");
      return;
    }

    const nextValue = editingValue.trim();

    if (!editingValueId || !nextValue) {
      setActionError("مقدار ویژگی نمی‌تواند خالی باشد.");
      return;
    }

    const currentValue = persistedValues.find(
      (item) => item.id === editingValueId,
    );

    if (!currentValue) {
      setActionError("مقدار موردنظر پیدا نشد.");
      return;
    }

    if (currentValue.value === nextValue) {
      cancelEditing();
      return;
    }

    setIsSaving(true);
    setActionError("");

    try {
      await onUpdatePersistedValue(editingValueId, nextValue);
      cancelEditing();
    } catch (error) {
      setActionError(
        error instanceof Error
          ? error.message
          : "ویرایش مقدار با خطا مواجه شد.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  /**
   * Requests deletion of a persisted value after explicit confirmation.
   *
   * @param valueId - ID of the value selected for deletion.
   * @returns Promise resolved after the deletion finishes.
   */
  const confirmDelete = async (valueId: number): Promise<void> => {
    if (!canDeleteValue) {
      setActionError("مجوز حذف مقدار ویژگی را نداری.");
      return;
    }

    setIsDeleting(true);
    setActionError("");

    try {
      await onDeletePersistedValue(valueId);
      setPendingDeleteId(null);
    } catch (error) {
      setActionError(
        error instanceof Error ? error.message : "حذف مقدار با خطا مواجه شد.",
      );
    } finally {
      setIsDeleting(false);
    }
  };

  /**
   * Handles removal based on whether a value has been persisted.
   *
   * @param value - Value selected for removal.
   * @returns Nothing.
   */
  const handleRemove = (value: string): void => {
    const persistedValue = persistedValues.find((item) => item.value === value);

    setActionError("");

    if (!persistedValue) {
      onRemoveValue(value);
      return;
    }

    if (!canDeleteValue) return;

    setEditingValueId(null);
    setPendingDeleteId(persistedValue.id);
  };

  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
      <h2 className="mb-2 font-bold text-gray-800">مقادیر قابل انتخاب</h2>

      <p className="mb-5 text-sm leading-6 text-gray-500">
        گزینه‌هایی را تعریف کن که هنگام ثبت محصول قابل انتخاب باشند.
      </p>

      {canCreateValue && (
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            value={newValue}
            onChange={(event) => onNewValueChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                onAddValue();
              }
            }}
            placeholder="مثلاً سفید"
            className={ATTRIBUTE_INPUT_CLASS}
          />

          <button
            type="button"
            onClick={onAddValue}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#edf4e9] px-5 py-3 text-sm font-medium text-[#315b3d] transition hover:bg-[#e1ecd9]"
          >
            <Plus size={17} />
            افزودن مقدار
          </button>
        </div>
      )}

      <div className="mt-5 flex flex-wrap gap-2">
        {values.map((value) => {
          const persistedValue = persistedValues.find(
            (item) => item.value === value,
          );

          const isEditingThisValue = persistedValue?.id === editingValueId;
          const isPendingDelete = persistedValue?.id === pendingDeleteId;

          if (isEditingThisValue && persistedValue) {
            return (
              <div
                key={persistedValue.id}
                className="flex flex-wrap items-center gap-2 rounded-lg border border-[#d7e5d1] bg-[#fafbf8] p-2"
              >
                <input
                  autoFocus
                  value={editingValue}
                  onChange={(event) => setEditingValue(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      void saveEditing();
                    }

                    if (event.key === "Escape") {
                      cancelEditing();
                    }
                  }}
                  disabled={isSaving}
                  className="min-w-24 rounded-lg border border-[#eae9e3] bg-white px-2 py-1.5 text-sm outline-none focus:border-[#315b3d]"
                />

                <button
                  type="button"
                  onClick={() => void saveEditing()}
                  disabled={isSaving}
                  aria-label="ذخیره مقدار"
                  className="text-[#315b3d] transition hover:text-green-700 disabled:opacity-50"
                >
                  <Check size={17} />
                </button>

                <button
                  type="button"
                  onClick={cancelEditing}
                  disabled={isSaving}
                  aria-label="لغو ویرایش"
                  className="text-gray-400 transition hover:text-red-500 disabled:opacity-50"
                >
                  <X size={17} />
                </button>
              </div>
            );
          }

          if (isPendingDelete && persistedValue) {
            return (
              <div
                key={persistedValue.id}
                className="flex flex-wrap items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm"
              >
                <span className="text-gray-700">{value}</span>
                <span className="text-xs text-red-600">حذف شود؟</span>

                <button
                  type="button"
                  onClick={() => void confirmDelete(persistedValue.id)}
                  disabled={isDeleting}
                  className="font-medium text-red-600 hover:text-red-700 disabled:opacity-50"
                >
                  تأیید
                </button>

                <button
                  type="button"
                  onClick={() => setPendingDeleteId(null)}
                  disabled={isDeleting}
                  className="text-gray-500 hover:text-gray-700 disabled:opacity-50"
                >
                  انصراف
                </button>
              </div>
            );
          }

          return (
            <span
              key={persistedValue?.id ?? value}
              className="inline-flex items-center gap-2 rounded-lg border border-[#eae9e3] bg-[#fafbf8] px-3 py-2 text-sm text-gray-700"
            >
              {value}

              {persistedValue && canUpdateValue && (
                <button
                  type="button"
                  onClick={() => startEditing(persistedValue)}
                  aria-label={`ویرایش ${value}`}
                  title="ویرایش مقدار"
                  className="text-gray-400 transition hover:text-[#315b3d]"
                >
                  <Pencil size={14} />
                </button>
              )}

              {(!persistedValue || canDeleteValue) && (
                <button
                  type="button"
                  onClick={() => handleRemove(value)}
                  aria-label={`حذف ${value}`}
                  title="حذف مقدار"
                  className="text-gray-400 transition hover:text-red-500"
                >
                  <X size={15} />
                </button>
              )}
            </span>
          );
        })}

        {values.length === 0 && (
          <p className="w-full rounded-xl border border-dashed border-[#eae9e3] py-8 text-center text-xs text-gray-400">
            هنوز مقداری تعریف نشده است.
          </p>
        )}
      </div>

      {actionError && (
        <p role="alert" className="mt-3 text-xs leading-6 text-red-600">
          {actionError}
        </p>
      )}

      <p className="mt-4 text-xs text-gray-400">
        تعداد مقادیر: {values.length.toLocaleString("fa-IR")}
      </p>
    </section>
  );
}
