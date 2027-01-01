import { clientApi } from "@/lib/api/client";

import type {
  AdminBanner,
  BannerApiEnvelope,
  BannerPlacement,
  CreateBannerPayload,
  DeleteBannerResponse,
  PublicBanner,
  UpdateBannerPayload,
} from "../types/banner.types";

/**
 * Query keys used by administrative and public banner requests.
 */
export const bannerKeys = {
  all: ["banners"] as const,

  admin: () => [...bannerKeys.all, "admin"] as const,

  adminLists: () => [...bannerKeys.admin(), "list"] as const,

  adminList: (placement?: BannerPlacement) =>
    [...bannerKeys.adminLists(), placement ?? "all"] as const,

  adminDetails: () => [...bannerKeys.admin(), "detail"] as const,

  adminDetail: (id: number) => [...bannerKeys.adminDetails(), id] as const,

  public: () => [...bannerKeys.all, "public"] as const,

  publicPlacement: (placement: BannerPlacement) =>
    [...bannerKeys.public(), placement] as const,
};

/**
 * Retrieves administrative banners.
 *
 * @param placement Optional placement filter.
 * @returns Matching banners, including inactive and scheduled entries.
 */
export async function getAdminBanners(
  placement?: BannerPlacement,
): Promise<AdminBanner[]> {
  const params = new URLSearchParams();

  if (placement) {
    params.set("placement", placement);
  }

  const query = params.toString();

  const response = await clientApi<BannerApiEnvelope<AdminBanner[]>>(
    `/admin/banners${query ? `?${query}` : ""}`,
  );

  return response.data;
}

/**
 * Retrieves one banner for administrative editing.
 *
 * @param id Banner identifier.
 * @returns The requested banner.
 */
export async function getAdminBanner(id: number): Promise<AdminBanner> {
  const response = await clientApi<BannerApiEnvelope<AdminBanner>>(
    `/admin/banners/${id}`,
  );

  return response.data;
}

/**
 * Creates a banner.
 *
 * @param payload Banner creation data.
 * @returns The newly created banner.
 */
export async function createAdminBanner(
  payload: CreateBannerPayload,
): Promise<AdminBanner> {
  const response = await clientApi<BannerApiEnvelope<AdminBanner>>(
    "/admin/banners",
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
  );

  return response.data;
}

/**
 * Updates an existing banner.
 *
 * @param id Banner identifier.
 * @param payload Fields to update.
 * @returns The updated banner.
 */
export async function updateAdminBanner(
  id: number,
  payload: UpdateBannerPayload,
): Promise<AdminBanner> {
  const response = await clientApi<BannerApiEnvelope<AdminBanner>>(
    `/admin/banners/${id}`,
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    },
  );

  return response.data;
}

/**
 * Deletes a banner.
 *
 * @param id Banner identifier.
 * @returns Deletion confirmation.
 */
export async function deleteAdminBanner(
  id: number,
): Promise<DeleteBannerResponse> {
  const response = await clientApi<BannerApiEnvelope<DeleteBannerResponse>>(
    `/admin/banners/${id}`,
    {
      method: "DELETE",
    },
  );

  return response.data;
}

/**
 * Retrieves publicly visible banners for a storefront placement.
 *
 * @param placement Requested storefront placement.
 * @returns Active banners within their configured display period.
 */
export async function getPublicBanners(
  placement: BannerPlacement,
): Promise<PublicBanner[]> {
  const response = await clientApi<BannerApiEnvelope<PublicBanner[]>>(
    `/banners/${placement}`,
  );

  return response.data;
}
