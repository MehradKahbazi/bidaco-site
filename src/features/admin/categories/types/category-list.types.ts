/**
 * Available category status filters.
 */
export type CategoryStatusFilter = "all" | "active" | "inactive";

/**
 * Props for the category statistics card.
 */
export interface CategoryStatCardProps {
  /** Card heading displayed above the value. */
  title: string;

  /** Numeric value displayed in the card. */
  value: number;

  /** Icon displayed inside the card. */
  icon: React.ReactNode;
}

/**
 * Props for category components that display a category thumbnail.
 */
export interface CategoryThumbnailProps {
  /** Category image URL, if available. */
  image: string | null;

  /** Category name used as the image alternative text. */
  name: string;
}

/**
 * Props for category status badge.
 */
export interface CategoryStatusBadgeProps {
  /** Whether the category is active. */
  active: boolean;
}

/**
 * Props for the category action buttons.
 */
export interface CategoryActionsProps {
  /** Category identifier. */
  categoryId: number;

  /** Current category active state. */
  active: boolean;

  /** Whether a status update or deletion is in progress. */
  disabled?: boolean;

  /** Called when the active status should change. */
  onToggle: () => void;

  /** Called when deletion is requested. */
  onDelete: () => void;
}
