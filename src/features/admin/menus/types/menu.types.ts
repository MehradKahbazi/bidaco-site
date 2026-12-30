/**
 * Defines the supported website navigation locations.
 */
export type MenuLocation = "header" | "footer";

/**
 * Defines how a menu URL should be interpreted.
 */
export type MenuItemType = "internal" | "external";

/**
 * Represents a menu item used by the existing administrative UI.
 *
 * @remarks
 * This legacy UI model uses string identifiers and remains compatible
 * with the current menu manager until its API integration is completed.
 */
export type AdminMenuItem = {
  /** UI identifier used by the existing menu manager. */
  id: string;

  /** Visible menu label. */
  title: string;

  /** Internal route or external URL. */
  url: string;

  /** URL interpretation type. */
  type: MenuItemType;

  /** Navigation location assigned to the item. */
  location: MenuLocation;

  /** Parent UI identifier, or null for root items. */
  parentId: string | null;

  /** Whether the URL opens in a new browser tab. */
  openInNewTab: boolean;

  /** Whether the item is visible in the storefront. */
  isActive: boolean;

  /** Display position among sibling items. */
  sortOrder: number;
};

/**
 * Represents a navigation menu in the existing administrative UI.
 */
export type AdminMenu = {
  /** UI identifier for the menu group. */
  id: string;

  /** Display title of the menu group. */
  title: string;

  /** Navigation location. */
  location: MenuLocation;

  /** Menu items belonging to this location. */
  items: AdminMenuItem[];
};

/**
 * Represents a menu item returned by the administrative API.
 *
 * @remarks
 * Unlike the legacy UI model, API identifiers are numeric and timestamps
 * are included in the response.
 */
export type AdminMenuApiItem = {
  /** Unique numeric menu item identifier. */
  id: number;

  /** Visible menu label. */
  title: string;

  /** Internal route or external URL. */
  url: string;

  /** URL interpretation type. */
  type: MenuItemType;

  /** Navigation location assigned to the item. */
  location: MenuLocation;

  /** Parent item identifier, or null for root items. */
  parentId: number | null;

  /** Whether the URL opens in a new browser tab. */
  openInNewTab: boolean;

  /** Whether the item is visible in the storefront. */
  isActive: boolean;

  /** Display position among sibling items. */
  sortOrder: number;

  /** Record creation timestamp. */
  createdAt: string;

  /** Record last-update timestamp. */
  updatedAt: string;
};

/**
 * Represents a menu item exposed by the public navigation API.
 */
export type PublicMenuItem = {
  /** Unique numeric menu item identifier. */
  id: number;

  /** Visible menu label. */
  title: string;

  /** Internal route or external URL. */
  url: string;

  /** URL interpretation type. */
  type: MenuItemType;

  /** Whether the URL opens in a new browser tab. */
  openInNewTab: boolean;

  /** Display position among sibling items. */
  sortOrder: number;

  /** Active direct submenu entries. */
  children: PublicMenuItem[];
};

/**
 * Defines the standard API response envelope.
 *
 * @template T Response payload type.
 */
export type MenuApiEnvelope<T> = {
  success: boolean;
  data: T;
  meta: unknown;
};

/**
 * Defines the payload required to create a menu item.
 */
export type CreateMenuItemPayload = {
  title: string;
  url: string;
  type: MenuItemType;
  location: MenuLocation;
  parentId?: number | null;
  openInNewTab?: boolean;
  isActive?: boolean;
  sortOrder?: number;
};

/**
 * Defines the fields that can be changed on an existing menu item.
 */
export type UpdateMenuItemPayload = Partial<CreateMenuItemPayload>;

/**
 * Represents one item's new position during sibling reordering.
 */
export type ReorderMenuItemPayload = {
  id: number;
  sortOrder: number;
};

/**
 * Defines a batch reordering request for one menu location and parent.
 */
export type ReorderMenuItemsPayload = {
  location: MenuLocation;
  parentId?: number | null;
  items: ReorderMenuItemPayload[];
};

/**
 * Represents the deletion confirmation returned by the API.
 */
export type DeleteMenuItemResponse = {
  id: number;
  deleted: true;
};
