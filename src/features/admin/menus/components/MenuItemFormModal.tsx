import { AlertCircle, Check, X } from "lucide-react";

import FormField from "./FormField";
import ToggleField from "./ToggleField";

import type { MenuFormValues } from "../hooks/use-menu-manager";
import type { AdminMenuApiItem } from "../types/menu.types";

/**
 * Defines the editor modal properties.
 */
type MenuItemFormModalProps = {
  isOpen: boolean;
  isEditing: boolean;
  isSaving: boolean;
  editingItemId: number | null;
  form: MenuFormValues;
  items: AdminMenuApiItem[];
  error: string;
  onChange: (values: MenuFormValues) => void;
  onClose: () => void;
  onSave: () => void;
};

/**
 * Renders the menu item editor independently from page state management.
 */
export default function MenuItemFormModal({
  isOpen,
  isEditing,
  isSaving,
  editingItemId,
  form,
  items,
  error,
  onChange,
  onClose,
  onSave,
}: MenuItemFormModalProps) {
  if (!isOpen) return null;

  /**
   * Updates a single form field without changing the remaining values.
   */
  function updateField<K extends keyof MenuFormValues>(
    key: K,
    value: MenuFormValues[K],
  ) {
    onChange({
      ...form,
      [key]: value,
    });
  }

  const inputClassName =
    "h-11 w-full rounded-xl border border-[#eae9e3] bg-[#fffefb] px-3 text-sm outline-none transition focus:border-[#78936e]";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/40 p-4">
      <div className="my-auto w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-[#eae9e3] px-5 py-4">
          <h2 className="font-bold text-[#123f35]">
            {isEditing ? "ویرایش آیتم منو" : "افزودن آیتم منو"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            aria-label="بستن"
            className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50"
          >
            <X size={19} />
          </button>
        </div>

        <div className="space-y-4 p-5">
          <FormField label="عنوان آیتم">
            <input
              value={form.title}
              onChange={(event) => updateField("title", event.target.value)}
              placeholder="مثلاً محصولات"
              className={inputClassName}
            />
          </FormField>

          <FormField label="نوع لینک">
            <select
              value={form.type}
              onChange={(event) => {
                const type = event.target.value as MenuFormValues["type"];

                onChange({
                  ...form,
                  type,
                  url: "",
                  openInNewTab: type === "external" ? form.openInNewTab : false,
                });
              }}
              className={inputClassName}
            >
              <option value="internal">لینک داخلی</option>
              <option value="external">لینک خارجی</option>
            </select>
          </FormField>

          <FormField label="آدرس لینک">
            <input
              dir="ltr"
              value={form.url}
              onChange={(event) => updateField("url", event.target.value)}
              placeholder={
                form.type === "internal" ? "/products" : "https://example.com"
              }
              className={`${inputClassName} text-left`}
            />
          </FormField>

          <FormField label="زیرمجموعه کدام آیتم باشد؟">
            <select
              value={form.parentId}
              onChange={(event) => updateField("parentId", event.target.value)}
              className={inputClassName}
            >
              <option value="">آیتم اصلی</option>

              {items
                .filter(
                  (item) => item.parentId === null && item.id !== editingItemId,
                )
                .map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title}
                  </option>
                ))}
            </select>
          </FormField>

          <div className="space-y-3 rounded-xl bg-[#fafaf7] p-4">
            {form.type === "external" && (
              <ToggleField
                label="باز شدن لینک در تب جدید"
                checked={form.openInNewTab}
                onChange={(value) => updateField("openInNewTab", value)}
              />
            )}

            <ToggleField
              label="نمایش در سایت"
              checked={form.isActive}
              onChange={(value) => updateField("isActive", value)}
            />
          </div>

          {error && (
            <div className="flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-600">
              <AlertCircle size={17} className="mt-0.5 shrink-0" />
              {error}
            </div>
          )}
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-[#eae9e3] p-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            className="h-10 rounded-xl border border-[#eae9e3] px-5 text-sm text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
          >
            انصراف
          </button>

          <button
            type="button"
            onClick={onSave}
            disabled={isSaving}
            className="flex h-10 items-center justify-center gap-2 rounded-xl bg-[#123f35] px-5 text-sm font-medium text-white transition hover:bg-[#0d3028] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Check size={17} />
            {isSaving ? "در حال ذخیره..." : "ذخیره آیتم"}
          </button>
        </div>
      </div>
    </div>
  );
}
