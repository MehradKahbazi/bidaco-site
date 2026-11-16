export type AttributeType = "text" | "number" | "select" | "multiselect";

export type AdminAttribute = {
  id: string;
  name: string;
  slug: string;
  type: AttributeType;
  values: string[];
  isFilterable: boolean;
  isRequired: boolean;
  status: "active" | "inactive";
  createdAt: string;
};
