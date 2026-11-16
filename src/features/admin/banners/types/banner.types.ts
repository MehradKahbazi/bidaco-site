export type BannerStatus = "active" | "inactive" | "scheduled";

export type BannerPlacement = "hero" | "middle" | "bottom" | "sidebar";

export type AdminBanner = {
  id: string;
  title: string;
  description: string;
  desktopImage: string;
  mobileImage: string;
  link: string;
  placement: BannerPlacement;
  status: BannerStatus;
  sortOrder: number;
  startDate: string;
  endDate: string;
  createdAt: string;
  updatedAt: string;
};
