/**
 * Defines the computed administrative status of a banner.
 */
export type BannerStatus = "active" | "inactive" | "scheduled";

/**
 * Defines the supported storefront banner placements.
 */
export type BannerPlacement = "hero" | "middle" | "bottom" | "sidebar";

/**
 * Represents a banner returned by the administrative API.
 */
export type AdminBanner = {
  id: number;
  title: string;
  description: string | null;
  link: string | null;
  placement: BannerPlacement;
  isActive: boolean;
  status: BannerStatus;
  sortOrder: number;
  startsAt: string | null;
  endsAt: string | null;
  desktopMediaId: number;
  desktopImage: string;
  mobileMediaId: number;
  mobileImage: string;
  createdAt: string;
  updatedAt: string;
};

/**
 * Represents a banner exposed to storefront visitors.
 */
export type PublicBanner = {
  id: number;
  title: string;
  description: string | null;
  link: string | null;
  placement: BannerPlacement;
  desktopImage: string;
  mobileImage: string;
  sortOrder: number;
};

/**
 * Defines the standard API response envelope.
 *
 * @template T Response payload type.
 */
export type BannerApiEnvelope<T> = {
  success: boolean;
  data: T;
  meta: unknown;
};

/**
 * Defines the fields required to create a banner.
 */
export type CreateBannerPayload = {
  title: string;
  description?: string | null;
  link?: string | null;
  placement: BannerPlacement;
  desktopMediaId: number;
  mobileMediaId: number;
  isActive?: boolean;
  sortOrder?: number;
  startsAt?: string | null;
  endsAt?: string | null;
};

/**
 * Defines the fields that can be changed on an existing banner.
 */
export type UpdateBannerPayload = Partial<CreateBannerPayload>;

/**
 * Represents the deletion confirmation returned by the API.
 */
export type DeleteBannerResponse = {
  id: number;
  deleted: true;
};
