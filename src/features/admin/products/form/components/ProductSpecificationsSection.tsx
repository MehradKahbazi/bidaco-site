"use client";

import type {
  ProductAttribute,
  ProductSpecificationFormValue,
} from "../types/product-form.types";

type ProductSpecificationsSectionProps = {
  attributes: ProductAttribute[];
  specifications: ProductSpecificationFormValue[];
  onChange: (specifications: ProductSpecificationFormValue[]) => void;
};

/**
 * Renders editable product-level attributes and their selected values.
 */
export default function ProductSpecificationsSection({
  attributes,
  specifications,
  onChange,
}: ProductSpecificationsSectionProps) {
  /**
   * Finds the current specification for an attribute.
   */
  const getSpecification = (attributeId: number) =>
    specifications.find((item) => item.attributeId === attributeId) ?? {
      attributeId,
      attributeValueIds: [],
      attributeValueId: "",
      value: "",
      numericValue: "",
    };

  /**
   * Updates one attribute without modifying other specifications.
   */
  const updateSpecification = (
    attributeId: number,
    changes: Partial<ProductSpecificationFormValue>,
  ) => {
    const current = getSpecification(attributeId);
    const updated = { ...current, ...changes };

    const next = specifications.some((item) => item.attributeId === attributeId)
      ? specifications.map((item) =>
          item.attributeId === attributeId ? updated : item,
        )
      : [...specifications, updated];

    onChange(next);
  };

  /**
   * Toggles one value in a MULTI_SELECT attribute.
   */
  const toggleMultiSelectValue = (
    attributeId: number,
    valueId: number,
    checked: boolean,
  ) => {
    const current = getSpecification(attributeId);
    const selectedIds = new Set(current.attributeValueIds ?? []);

    if (checked) {
      selectedIds.add(String(valueId));
    } else {
      selectedIds.delete(String(valueId));
    }

    updateSpecification(attributeId, {
      attributeValueIds: Array.from(selectedIds),
      attributeValueId: "",
      value: "",
      numericValue: "",
    });
  };

  if (attributes.length === 0) {
    return null;
  }

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-gray-900">
          ویژگی‌های محصول
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          مشخصات اختصاصی این محصول را وارد کنید.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {attributes.map((attribute) => {
          const specification = getSpecification(attribute.id);

          return (
            <div key={attribute.id} className="space-y-2">
              <label
                htmlFor={`product-attribute-${attribute.id}`}
                className="block text-sm font-medium text-gray-700"
              >
                {attribute.name}
                {attribute.unit && (
                  <span className="mr-1 text-xs text-gray-400">
                    ({attribute.unit})
                  </span>
                )}
              </label>

              {attribute.type === "TEXT" && (
                <input
                  id={`product-attribute-${attribute.id}`}
                  type="text"
                  value={specification.value}
                  onChange={(event) =>
                    updateSpecification(attribute.id, {
                      value: event.target.value,
                      numericValue: "",
                      attributeValueId: "",
                      attributeValueIds: [],
                    })
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-green-700 focus:ring-1 focus:ring-green-700"
                  placeholder={`مقدار ${attribute.name}`}
                />
              )}

              {attribute.type === "NUMBER" && (
                <input
                  id={`product-attribute-${attribute.id}`}
                  type="number"
                  value={specification.numericValue}
                  onChange={(event) =>
                    updateSpecification(attribute.id, {
                      numericValue: event.target.value,
                      value: "",
                      attributeValueId: "",
                      attributeValueIds: [],
                    })
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-green-700 focus:ring-1 focus:ring-green-700"
                  placeholder={`مقدار ${attribute.name}`}
                />
              )}

              {attribute.type === "BOOLEAN" && (
                <select
                  id={`product-attribute-${attribute.id}`}
                  value={specification.value}
                  onChange={(event) =>
                    updateSpecification(attribute.id, {
                      value: event.target.value,
                      numericValue: "",
                      attributeValueId: "",
                      attributeValueIds: [],
                    })
                  }
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-green-700 focus:ring-1 focus:ring-green-700"
                >
                  <option value="">انتخاب کنید</option>
                  <option value="true">بله</option>
                  <option value="false">خیر</option>
                </select>
              )}

              {attribute.type === "SELECT" && (
                <select
                  id={`product-attribute-${attribute.id}`}
                  value={specification.attributeValueId}
                  onChange={(event) =>
                    updateSpecification(attribute.id, {
                      attributeValueId: event.target.value,
                      attributeValueIds: [],
                      value: "",
                      numericValue: "",
                    })
                  }
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-green-700 focus:ring-1 focus:ring-green-700"
                >
                  <option value="">انتخاب کنید</option>
                  {attribute.values.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.value}
                    </option>
                  ))}
                </select>
              )}

              {attribute.type === "MULTI_SELECT" && (
                <div className="space-y-2 rounded-lg border border-gray-200 p-3">
                  {attribute.values.length === 0 ? (
                    <p className="text-xs text-gray-400">
                      مقداری برای این ویژگی تعریف نشده است.
                    </p>
                  ) : (
                    attribute.values.map((item) => {
                      const selected = (
                        specification.attributeValueIds ?? []
                      ).includes(String(item.id));

                      return (
                        <label
                          key={item.id}
                          className="flex cursor-pointer items-center gap-2 text-sm text-gray-700"
                        >
                          <input
                            type="checkbox"
                            checked={selected}
                            onChange={(event) =>
                              toggleMultiSelectValue(
                                attribute.id,
                                item.id,
                                event.target.checked,
                              )
                            }
                            className="h-4 w-4 rounded border-gray-300 text-green-700 accent-green-700 focus:ring-green-700"
                          />
                          <span>{item.value}</span>
                        </label>
                      );
                    })
                  )}
                </div>
              )}

              {attribute.type === "COLOR" && (
                <div className="flex flex-wrap gap-2">
                  {attribute.values.map((item) => {
                    const selected =
                      specification.attributeValueId === String(item.id);

                    return (
                      <button
                        key={item.id}
                        type="button"
                        title={item.value}
                        aria-label={item.value}
                        aria-pressed={selected}
                        onClick={() =>
                          updateSpecification(attribute.id, {
                            attributeValueId: selected ? "" : String(item.id),
                            attributeValueIds: [],
                            value: "",
                            numericValue: "",
                          })
                        }
                        className={`flex h-9 items-center gap-2 rounded-lg border px-2 text-xs transition ${
                          selected
                            ? "border-green-700 bg-green-50 ring-1 ring-green-700"
                            : "border-gray-200 hover:border-gray-400"
                        }`}
                      >
                        {item.colorHex && (
                          <span
                            className="h-4 w-4 rounded-full border border-black/10"
                            style={{ backgroundColor: item.colorHex }}
                          />
                        )}
                        {item.value}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
