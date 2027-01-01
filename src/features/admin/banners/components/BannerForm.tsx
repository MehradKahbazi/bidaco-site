"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

import type {
  AdminBanner,
  BannerPlacement,
  CreateBannerPayload,
} from "../types/banner.types";

import {
  useCreateAdminBanner,
  useUpdateAdminBanner,
} from "../hooks/use-banners";

import BannerBasicInfoSection from "./banner-form/BannerBasicInfoSection";
import BannerImagesSection from "./banner-form/BannerImagesSection";
import type { BannerImageTarget } from "./banner-form/BannerImagesSection";
import BannerSettingsSection from "./banner-form/BannerSettingsSection";
import BannerScheduleSection from "./banner-form/BannerScheduleSection";
import BannerPreview from "./banner-form/BannerPreview";
import BannerFormNotice from "./banner-form/BannerFormNotice";
import BannerFormActions from "./banner-form/BannerFormActions";

type MediaUploadEnvelope = {
  success?: boolean;
  data?: {
    id?: number;
    path?: string;
  };
  message?: string;
};

/**
 * Defines the properties required to create or edit a banner.
 */
type BannerFormProps = {
  mode: "create" | "edit";
  initialData?: AdminBanner;
};

/**
 * Converts a calendar date into an ISO timestamp at the selected UTC boundary.
 *
 * @param date - Calendar date in YYYY-MM-DD format.
 * @param boundary - Start or end of the selected calendar day.
 * @returns ISO timestamp, or null when no date was selected.
 */
function toScheduleTimestamp(
  date: string,
  boundary: "start" | "end",
): string | null {
  if (!date) {
    return null;
  }

  const time = boundary === "start" ? "T00:00:00.000Z" : "T23:59:59.999Z";

  return new Date(`${date}${time}`).toISOString();
}

/**
 * Manages banner form state, media uploads, validation, and API submission.
 *
 * Desktop and mobile images are uploaded independently. Their media IDs are
 * submitted to the backend instead of relying on image paths supplied by the UI.
 *
 * @param props - Form mode and optional existing banner data.
 * @returns The complete banner administration form.
 */
export default function BannerForm({ mode, initialData }: BannerFormProps) {
  const router = useRouter();

  const createMutation = useCreateAdminBanner();
  const updateMutation = useUpdateAdminBanner();

  const [title, setTitle] = useState(initialData?.title ?? "");
  const [description, setDescription] = useState(
    initialData?.description ?? "",
  );
  const [desktopImage, setDesktopImage] = useState(
    initialData?.desktopImage ?? "",
  );
  const [mobileImage, setMobileImage] = useState(
    initialData?.mobileImage ?? "",
  );
  const [desktopMediaId, setDesktopMediaId] = useState<number | null>(
    initialData?.desktopMediaId ?? null,
  );
  const [mobileMediaId, setMobileMediaId] = useState<number | null>(
    initialData?.mobileMediaId ?? null,
  );
  const [uploadingTarget, setUploadingTarget] =
    useState<BannerImageTarget | null>(null);
  const [link, setLink] = useState(initialData?.link ?? "");
  const [placement, setPlacement] = useState<BannerPlacement>(
    initialData?.placement ?? "hero",
  );
  const [isActive, setIsActive] = useState(initialData?.isActive ?? false);
  const [sortOrder, setSortOrder] = useState(
    String(initialData?.sortOrder ?? 0),
  );
  const [startDate, setStartDate] = useState(
    initialData?.startsAt?.slice(0, 10) ?? "",
  );
  const [endDate, setEndDate] = useState(
    initialData?.endsAt?.slice(0, 10) ?? "",
  );
  const [notice, setNotice] = useState("");

  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  /**
   * Uploads one image and stores its returned media identifier and path.
   *
   * @param target - Banner image slot being updated.
   * @param file - Image selected by the administrator.
   */
  const handleImageUpload = async (
    target: BannerImageTarget,
    file: File,
  ): Promise<void> => {
    setUploadingTarget(target);
    setNotice("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/admin/media/upload", {
        method: "POST",
        credentials: "same-origin",
        body: formData,
      });

      const result = (await response
        .json()
        .catch(() => null)) as MediaUploadEnvelope | null;

      const mediaId = result?.data?.id;
      const mediaPath = result?.data?.path;

      if (
        !response.ok ||
        !Number.isInteger(mediaId) ||
        !mediaId ||
        typeof mediaPath !== "string" ||
        !mediaPath.trim()
      ) {
        throw new Error(result?.message ?? "آپلود تصویر با خطا مواجه شد.");
      }

      if (target === "desktop") {
        setDesktopMediaId(mediaId);
        setDesktopImage(mediaPath);
      } else {
        setMobileMediaId(mediaId);
        setMobileImage(mediaPath);
      }

      setNotice("تصویر با موفقیت آپلود شد.");
    } catch (uploadError) {
      setNotice(
        uploadError instanceof Error
          ? uploadError.message
          : "آپلود تصویر با خطا مواجه شد.",
      );
    } finally {
      setUploadingTarget(null);
    }
  };

  /**
   * Validates form values and submits the banner to the appropriate API.
   *
   * Schedule dates are sent as UTC calendar-day boundaries so the selected
   * dates remain consistent when the backend parses the ISO timestamps.
   *
   * @param event - Native form submission event.
   */
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice("");

    if (isSubmitting) {
      return;
    }

    if (uploadingTarget !== null) {
      setNotice("لطفاً تا پایان آپلود تصویر صبر کنید.");
      return;
    }

    if (!title.trim()) {
      setNotice("عنوان بنر را وارد کنید.");
      return;
    }

    if (!desktopMediaId || !mobileMediaId) {
      setNotice("تصویر دسکتاپ و موبایل را انتخاب و آپلود کنید.");
      return;
    }

    const normalizedLink = link.trim();

    if (normalizedLink) {
      const isInternalLink =
        normalizedLink.startsWith("/") &&
        !normalizedLink.startsWith("//") &&
        !normalizedLink.startsWith("/\\");

      let isExternalLink = false;

      try {
        const parsedUrl = new URL(normalizedLink);

        isExternalLink =
          (parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:") &&
          Boolean(parsedUrl.hostname);
      } catch {
        isExternalLink = false;
      }

      if (!isInternalLink && !isExternalLink) {
        setNotice(
          "لینک مقصد باید یک مسیر داخلی معتبر یا آدرس HTTP/HTTPS باشد.",
        );
        return;
      }
    }

    const parsedSortOrder = Number(sortOrder);

    if (
      !Number.isInteger(parsedSortOrder) ||
      parsedSortOrder < 0 ||
      sortOrder.trim() === ""
    ) {
      setNotice("ترتیب نمایش باید یک عدد صحیح غیرمنفی باشد.");
      return;
    }

    if (startDate && endDate && endDate < startDate) {
      setNotice("تاریخ پایان نمی‌تواند قبل از تاریخ شروع باشد.");
      return;
    }

    const payload: CreateBannerPayload = {
      title: title.trim(),
      description: description.trim() || null,
      link: normalizedLink || null,
      placement,
      desktopMediaId,
      mobileMediaId,
      isActive,
      sortOrder: parsedSortOrder,
      startsAt: toScheduleTimestamp(startDate, "start"),
      endsAt: toScheduleTimestamp(endDate, "end"),
    };

    try {
      if (mode === "create") {
        await createMutation.mutateAsync(payload);
        setNotice("بنر با موفقیت ایجاد شد.");
      } else {
        if (!initialData) {
          throw new Error("اطلاعات بنر برای ویرایش در دسترس نیست.");
        }

        await updateMutation.mutateAsync({
          id: initialData.id,
          payload,
        });

        setNotice("تغییرات بنر با موفقیت ذخیره شد.");
      }

      router.push("/admin/banners");
      router.refresh();
    } catch (submissionError) {
      setNotice(
        submissionError instanceof Error
          ? submissionError.message
          : "ذخیره اطلاعات بنر با خطا مواجه شد.",
      );
    }
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/banners"
          className="rounded-xl border border-[#eae9e3] bg-white p-2.5 text-gray-500 hover:bg-gray-50"
        >
          <ArrowRight size={19} />
        </Link>

        <div>
          <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
            {mode === "create" ? "ایجاد بنر جدید" : "ویرایش بنر"}
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            اطلاعات و تنظیمات نمایش بنر را وارد کنید.
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-5 xl:grid-cols-[1fr_320px]"
      >
        <div className="space-y-5">
          <BannerBasicInfoSection
            title={title}
            description={description}
            link={link}
            onTitleChange={setTitle}
            onDescriptionChange={setDescription}
            onLinkChange={setLink}
          />

          <BannerImagesSection
            desktopImage={desktopImage}
            mobileImage={mobileImage}
            desktopMediaId={desktopMediaId}
            mobileMediaId={mobileMediaId}
            uploadingTarget={uploadingTarget}
            onUpload={handleImageUpload}
          />

          <BannerPreview
            desktopImage={desktopImage}
            mobileImage={mobileImage}
          />
        </div>

        <aside className="space-y-5">
          <BannerSettingsSection
            placement={placement}
            sortOrder={sortOrder}
            isActive={isActive}
            onPlacementChange={setPlacement}
            onSortOrderChange={setSortOrder}
            onIsActiveChange={setIsActive}
          />

          <BannerScheduleSection
            startDate={startDate}
            endDate={endDate}
            onStartDateChange={setStartDate}
            onEndDateChange={setEndDate}
          />
        </aside>

        <div className="space-y-3 xl:col-span-2">
          <BannerFormNotice message={notice} />

          <BannerFormActions
            mode={mode}
            isSubmitting={isSubmitting || uploadingTarget !== null}
          />
        </div>
      </form>
    </div>
  );
}
