/**
 * Defines the attribute types used by the current mock-based UI.
 */
export type MockAttributeType = "text" | "number" | "select" | "multiselect";

/**
 * Represents an attribute used by the current mock-based UI.
 */
export type MockAdminAttribute = {
  /** Unique string identifier of the mock attribute. */
  id: string;
  /** Display name of the attribute. */
  name: string;
  /** URL-friendly identifier of the attribute. */
  slug: string;
  /** Input type used by the mock form. */
  type: MockAttributeType;
  /** Available string values for selectable attributes. */
  values: string[];
  /** Indicates whether the attribute can be used in filters. */
  isFilterable: boolean;
  /** Indicates whether the attribute is required. */
  isRequired: boolean;
  /** Current mock status of the attribute. */
  status: "active" | "inactive";
  /** Creation date displayed by the mock UI. */
  createdAt: string;
};
