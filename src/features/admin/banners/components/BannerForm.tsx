"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type {
  AdminBanner,
  BannerPlacement,
  BannerStatus,
} from "../types/banner.types";

import BannerBasicInfoSection from "./banner-form/BannerBasicInfoSection";
import BannerImagesSection from "./banner-form/BannerImagesSection";
import BannerSettingsSection from "./banner-form/BannerSettingsSection";
import BannerScheduleSection from "./banner-form/BannerScheduleSection";
import BannerPreview from "./banner-form/BannerPreview";
import BannerFormNotice from "./banner-form/BannerFormNotice";
import BannerFormActions from "./banner-form/BannerFormActions";

/**
 * Defines the properties required to create or edit a banner.
 */
type BannerFormProps = {
  mode: "create" | "edit";
  initialData?: AdminBanner;
};

/**
 * Manages banner form state, validation, and section composition.
 */
export default function BannerForm({ mode, initialData }: BannerFormProps) {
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
  const [link, setLink] = useState(initialData?.link ?? "");
  const [placement, setPlacement] = useState<BannerPlacement>(
    initialData?.placement ?? "hero",
  );
  const [status, setStatus] = useState<BannerStatus>(
    initialData?.status ?? "inactive",
  );
  const [sortOrder, setSortOrder] = useState(
    String(initialData?.sortOrder ?? 1),
  );
  const [startDate, setStartDate] = useState(
    initialData?.startsAt?.slice(0, 10) ?? "",
  );
  const [endDate, setEndDate] = useState(
    initialData?.endsAt?.slice(0, 10) ?? "",
  );
  const [notice, setNotice] = useState("");

  /**
   * Validates the form and displays the current mock submission result.
   */
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!title.trim()) {
      setNotice("عنوان بنر را وارد کنید.");
      return;
    }

    if (!desktopImage.trim()) {
      setNotice("مسیر تصویر دسکتاپ را وارد کنید.");
      return;
    }

    if (!mobileImage.trim()) {
      setNotice("مسیر تصویر موبایل را وارد کنید.");
      return;
    }

    if (link.trim() && !/^(\/(?!\/)|https?:\/\/)/i.test(link.trim())) {
      setNotice("لینک مقصد باید با / یا آدرس کامل HTTP شروع شود.");
      return;
    }

    if (!Number.isInteger(Number(sortOrder)) || Number(sortOrder) < 0) {
      setNotice("ترتیب نمایش باید یک عدد صحیح غیرمنفی باشد.");
      return;
    }

    if (startDate && endDate && endDate < startDate) {
      setNotice("تاریخ پایان نمی‌تواند قبل از تاریخ شروع باشد.");
      return;
    }

    if (status === "scheduled" && (!startDate || !endDate)) {
      setNotice("برای بنر زمان‌بندی‌شده، تاریخ شروع و پایان لازم است.");
      return;
    }

    setNotice(
      mode === "create"
        ? "بنر به‌صورت نمایشی ثبت شد. برای ذخیره دائمی باید API متصل شود."
        : "تغییرات بنر به‌صورت نمایشی ثبت شد. برای ذخیره دائمی باید API متصل شود.",
    );
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* Page heading */}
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
        {/* Main form sections */}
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
            onDesktopImageChange={setDesktopImage}
            onMobileImageChange={setMobileImage}
          />

          <BannerPreview
            desktopImage={desktopImage}
            mobileImage={mobileImage}
          />
        </div>

        {/* Banner configuration */}
        <aside className="space-y-5">
          <BannerSettingsSection
            placement={placement}
            sortOrder={sortOrder}
            status={status}
            onPlacementChange={setPlacement}
            onSortOrderChange={setSortOrder}
            onStatusChange={setStatus}
          />

          <BannerScheduleSection
            startDate={startDate}
            endDate={endDate}
            onStartDateChange={setStartDate}
            onEndDateChange={setEndDate}
          />
        </aside>

        {/* Submission feedback and actions */}
        <div className="space-y-3 xl:col-span-2">
          <BannerFormNotice message={notice} />

          <BannerFormActions mode={mode} />
        </div>
      </form>
    </div>
  );
}
