
"use client";

import { Share2 } from "lucide-react";

type Props = {
  title: string;
};

export default function ShareArticleButton({ title }: Props) {
  const handleShare = async () => {
    const url = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({ title, url });
      } else {
        await navigator.clipboard.writeText(url);
      }
    } catch (error) {
      // کاربر ممکن است پنجره اشتراک‌گذاری را ببندد.
      console.error("Share failed:", error);
    }
  };

  return (
    <button
      onClick={handleShare}
      className="inline-flex items-center gap-2 rounded-xl bg-[#edf4e9] px-4 py-3 text-sm font-semibold text-[#123f35] transition hover:bg-[#e1ebdc]"
    >
      <Share2 size={17} />
      اشتراک‌گذاری مقاله
    </button>
  );
}
