/**
 * Defines the attribute types supported by the backend and admin UI.
 */
export type MockAttributeType =
  | "text"
  | "number"
  | "boolean"
  | "color"
  | "select"
  | "multiselect";

/**
 * Represents an attribute in the current admin presentation layer.
 */
export type MockAdminAttribute = {
  /** Unique attribute identifier. */
  id: string;

  /** Display name of the attribute. */
  name: string;

  /** URL-friendly attribute identifier. */
  slug: string;

  /** Attribute input type. */
  type: MockAttributeType;

  /** Selectable values displayed by the admin UI. */
  values: string[];

  /** Indicates whether the attribute can be used in filters. */
  isFilterable: boolean;

  /** Indicates whether the attribute is required. */
  isRequired: boolean;

  /** Current presentation status. */
  status: "active" | "inactive";

  /** Attribute creation date. */
  createdAt: string;
};
