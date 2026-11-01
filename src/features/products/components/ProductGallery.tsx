"use client";

import Image from "next/image";
import { useState } from "react";
import { Image as ImageIcon } from "lucide-react";

type ProductGalleryProps = {
  title: string;
  images: string[];
};

export default function ProductGallery({ title, images }: ProductGalleryProps) {
  const [activeImage, setActiveImage] = useState(0);

  return (
    <section className="min-w-0">
      <div className="relative aspect-square overflow-hidden rounded-2xl border border-[#eae9e3] bg-white sm:rounded-3xl">
        <Image
          key={images[activeImage]}
          src={images[activeImage]}
          alt={title}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-contain p-3 sm:p-6"
        />

        <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-[#edf4e9] px-3 py-1.5 text-xs font-medium text-[#123f35]">
          <ImageIcon size={14} />
          تصویر محصول
        </span>
      </div>

      <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => setActiveImage(index)}
            aria-label={`نمایش تصویر ${index + 1}`}
            aria-pressed={activeImage === index}
            className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border bg-white transition sm:h-24 sm:w-24 ${
              activeImage === index
                ? "border-[#123f35] ring-1 ring-[#123f35]"
                : "border-[#eae9e3] hover:border-[#9caf9f]"
            }`}
          >
            <Image
              src={image}
              alt={`${title} - تصویر ${index + 1}`}
              fill
              sizes="96px"
              className="object-contain p-1.5"
            />
          </button>
        ))}
      </div>
    </section>
  );
}
