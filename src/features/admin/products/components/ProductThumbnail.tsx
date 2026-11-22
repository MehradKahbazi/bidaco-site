import { Package } from "lucide-react";

/**
 * Renders the placeholder thumbnail used by the product listing.
 *
 * The listing API returns media paths, but the public media URL convention
 * is not assumed here. Image rendering will be connected with the product
 * form and media configuration in the next product-management batch.
 *
 * @returns Product placeholder icon.
 */
export default function ProductThumbnail() {
  return (
    <div className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-xl bg-[#f3f5f0]">
      <Package size={21} className="text-[#78936e]" />
    </div>
  );
}
