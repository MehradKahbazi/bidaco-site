import type {
  AdminBanner,
  BannerPlacement,
  BannerStatus,
} from "../../types/banner.types";

/** Represents the available banner filter values. */
export type BannerStatusFilter = BannerStatus | "all";
export type BannerPlacementFilter = BannerPlacement | "all";

/** Defines the state and callbacks required by the banner filters. */
export type BannerFiltersProps = {
  search: string;
  statusFilter: BannerStatusFilter;
  placementFilter: BannerPlacementFilter;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: BannerStatusFilter) => void;
  onPlacementChange: (value: BannerPlacementFilter) => void;
};

/** Defines the callbacks shared by banner action controls. */
export type BannerActionProps = {
  banner: AdminBanner;
  onToggleStatus: (id: number) => void;
  onDelete: (banner: AdminBanner) => void;
};

/** Defines the data required to render banner statistics. */
export type BannerStatsProps = {
  total: number;
  active: number;
  scheduled: number;
};

/** Defines the properties used by the banner thumbnail. */
export type BannerThumbnailProps = {
  src: string;
  alt?: string;
};

/** Defines the data and actions required by the desktop banner table. */
export type BannersDesktopTableProps = {
  banners: AdminBanner[];
  onToggleStatus: (id: number) => void;
  onDelete: (banner: AdminBanner) => void;
};

/** Defines the data and actions required by the mobile banner list. */
export type BannersMobileListProps = {
  banners: AdminBanner[];
  onToggleStatus: (id: number) => void;
  onDelete: (banner: AdminBanner) => void;
};

/** Defines the properties required by the banner deletion dialog. */
export type BannerDeleteDialogProps = {
  banner: AdminBanner | null;
  onClose: () => void;
  onConfirm: () => void;
};
