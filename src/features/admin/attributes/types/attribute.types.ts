/**
 * Defines the supported scopes for administrative attributes.
 */
export type AttributeScope = "PRODUCT" | "VARIANT";

/**
 * Defines the supported data types for administrative attributes.
 */
export type AttributeType =
  | "TEXT"
  | "NUMBER"
  | "BOOLEAN"
  | "COLOR"
  | "SELECT"
  | "MULTI_SELECT";

/**
 * Represents a selectable value belonging to an attribute.
 */
export type AttributeValue = {
  /** Unique identifier of the attribute value. */
  id: number;

  /** Human-readable value displayed in the admin panel. */
  value: string;

  /** URL-friendly identifier of the value. */
  slug: string | null;

  /** Hexadecimal color code when the value represents a color. */
  colorHex: string | null;

  /** Display order of the value. */
  sortOrder: number | null;

  /** Date when the value was created. */
  createdAt: string;

  /** Date when the value was last updated. */
  updatedAt: string;

  /** Soft deletion timestamp, or null when the value is active. */
  deletedAt: string | null;
};

/**
 * Represents an administrative product or variant attribute.
 */
export type AdminAttribute = {
  /** Unique identifier of the attribute. */
  id: number;

  /** Display name of the attribute. */
  name: string;

  /** URL-friendly identifier of the attribute. */
  slug: string;

  /** Data type used to interpret the attribute value. */
  type: AttributeType;

  /** Determines whether the attribute belongs to products or variants. */
  scope: AttributeScope;

  /** Optional measurement unit associated with the attribute. */
  unit: string | null;

  /** Indicates whether the attribute can be used in product filters. */
  filterable: boolean;

  /** Indicates whether the attribute can be used for search. */
  searchable: boolean;

  /** Indicates whether the attribute is active. */
  active: boolean;

  /** Display order of the attribute. */
  sortOrder: number;

  /** Selectable values associated with the attribute. */
  values: AttributeValue[];

  /** Date when the attribute was created. */
  createdAt: string;

  /** Date when the attribute was last updated. */
  updatedAt: string;

  /** Soft deletion timestamp, or null when the attribute is active. */
  deletedAt: string | null;
};

/**
 * Represents the standard API response envelope.
 *
 * @template T Type of the response payload.
 */
export type ApiEnvelope<T> = {
  /** Indicates whether the request was successful. */
  success: boolean;

  /** Response payload returned by the API. */
  data: T;

  /** Additional response metadata. */
  meta: unknown;
};
