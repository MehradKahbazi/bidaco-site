"use client";

import Link from "next/link";
import { useAdminBanner } from "../hooks/use-banners";
import BannerForm from "./BannerForm";

type BannerEditPageProps = {
  bannerId: number;
};

/**
 * Loads the requested banner before mounting the edit form.
 *
 * @param props - Identifier of the banner being edited.
 * @returns Loading state, error state, or the populated banner form.
 */
export default function BannerEditPage({ bannerId }: BannerEditPageProps) {
  const {
    data: banner,
    isPending,
    isError,
    error,
    refetch,
  } = useAdminBanner(bannerId);

  if (isPending) {
    return (
      <div className="rounded-2xl border border-[#eae9e3] bg-white p-8 text-center">
        <p className="text-sm text-gray-500">در حال دریافت اطلاعات بنر...</p>
      </div>
    );
  }

  if (isError || !banner) {
    return (
      <div
        className="space-y-4 rounded-2xl border border-[#eae9e3] bg-white p-8 text-center"
        dir="rtl"
      >
        <p className="text-sm text-red-600">
          {error instanceof Error
            ? error.message
            : "دریافت اطلاعات بنر با خطا مواجه شد."}
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => refetch()}
            className="rounded-xl bg-[#123f35] px-5 py-2.5 text-sm text-white hover:bg-[#1b5547]"
          >
            تلاش مجدد
          </button>

          <Link
            href="/admin/banners"
            className="rounded-xl border border-[#eae9e3] px-5 py-2.5 text-sm text-gray-600 hover:bg-gray-50"
          >
            بازگشت به لیست بنرها
          </Link>
        </div>
      </div>
    );
  }

  return <BannerForm mode="edit" initialData={banner} />;
}
