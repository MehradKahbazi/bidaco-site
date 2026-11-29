import type { MockAdminAttribute } from "../../types/attribute.mock.types";

/**
 * Defines the currently supported attribute status filters.
 */
export type AttributeStatusFilter = "all" | "active" | "inactive";

/**
 * Defines the currently supported attribute type filters.
 */
export type AttributeTypeFilter = "all" | MockAdminAttribute["type"];

/**
 * Defines the filters used by the attributes table.
 */
export type AttributeTableFilters = {
  /** Search query applied to attribute name, slug, and identifier. */
  search: string;
  /** Selected attribute type filter. */
  type: AttributeTypeFilter;
  /** Selected attribute status filter. */
  status: AttributeStatusFilter;
};

/**
 * Defines the callbacks required by attribute action controls.
 */
export type AttributeActionHandlers = {
  /** Toggles the active state of an attribute. */
  onToggle: (attribute: MockAdminAttribute) => void | Promise<void>;

  /** Requests deletion of an attribute. */
  onDelete: (attribute: MockAdminAttribute) => void;
};
