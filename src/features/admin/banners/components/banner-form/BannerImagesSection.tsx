import { Image as ImageIcon } from "lucide-react";
import ImagePathField from "./ImagePathField";

/**
 * Collects desktop and mobile banner image paths.
 *
 * @param props - Current image paths and their update handlers.
 * @returns The banner images section.
 */
export default function BannerImagesSection({
  desktopImage,
  mobileImage,
  onDesktopImageChange,
  onMobileImageChange,
}: {
  desktopImage: string;
  mobileImage: string;
  onDesktopImageChange: (value: string) => void;
  onMobileImageChange: (value: string) => void;
}) {
  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
      <div className="flex items-center gap-2">
        <ImageIcon size={19} className="text-[#78936e]" />
        <h2 className="font-semibold text-gray-800">تصاویر بنر</h2>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
        <ImagePathField
          label="تصویر دسکتاپ"
          value={desktopImage}
          onChange={onDesktopImageChange}
          placeholder="/banners/hero-desktop.jpg"
        />

        <ImagePathField
          label="تصویر موبایل"
          value={mobileImage}
          onChange={onMobileImageChange}
          placeholder="/banners/hero-mobile.jpg"
        />
      </div>

      <p className="mt-4 rounded-xl bg-[#f8f8f5] p-3 text-xs leading-6 text-gray-500">
        در این نسخه مسیر فایل وارد می‌شود و آپلود واقعی وجود ندارد. فایل‌ها باید
        از قبل در پوشه public قرار گرفته باشند.
      </p>
    </section>
  );
}
