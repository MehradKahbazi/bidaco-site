import { FolderTree } from "lucide-react";

import type { CategoryThumbnailProps } from "../types/category-list.types";

/**
 * Displays a category image or a fallback folder icon.
 */
export default function CategoryThumbnail({
  image,
  name,
}: CategoryThumbnailProps) {
  return (
    <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#f6f6f1]">
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt={name} className="size-full object-cover" />
      ) : (
        <FolderTree size={21} className="text-[#78936e]" />
      )}
    </div>
  );
}
