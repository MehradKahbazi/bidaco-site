import type { AttributeScope } from "../../types/attribute.types";
import type { MockAttributeType } from "../../types/attribute.mock.types";

/**
 * Represents the editable values managed by the attribute form.
 */
export type AttributeFormValues = {
  /** Display name of the attribute. */
  name: string;
  /** URL-friendly identifier of the attribute. */
  slug: string;
  /** Input type used to collect the attribute value. */
  type: MockAttributeType;
  /** Catalog level where the attribute is available. */
  scope: AttributeScope;
  /** Available options for selectable attribute types. */
  values: string[];
  /** Determines whether the attribute can be used in filters. */
  isFilterable: boolean;
  /** Determines whether the attribute is required. */
  isRequired: boolean;
  /** Current publication status of the attribute. */
  status: "active" | "inactive";
};
