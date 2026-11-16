export type MenuLocation = "header" | "footer";

export type MenuItemType = "internal" | "external";

export type AdminMenuItem = {
  id: string;
  title: string;
  url: string;
  type: MenuItemType;
  location: MenuLocation;
  parentId: string | null;
  openInNewTab: boolean;
  isActive: boolean;
  sortOrder: number;
};

export type AdminMenu = {
  id: string;
  title: string;
  location: MenuLocation;
  items: AdminMenuItem[];
};
