"use client";

import Image from "next/image";
import { Image as ImageIcon } from "lucide-react";
import FormField from "./FormField";
import type { BannerImageFieldProps } from "./banner-form.types";

/**
 * Provides an image path input with an optimized preview.
 *
 * The preview supports both local public assets and external image URLs.
 */
export default function ImagePathField({
  label,
  value,
  onChange,
  placeholder,
}: BannerImageFieldProps) {
  return (
    <FormField label={label} required>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        dir="ltr"
        className="w-full rounded-xl border border-[#eae9e3] bg-white px-3.5 py-3 text-left text-sm outline-none transition placeholder:text-[#b0b0a8] focus:border-[#78936e]"
      />

      <div className="relative mt-3 aspect-[16/7] overflow-hidden rounded-xl bg-[#f8f8f5]">
        {value.trim() ? (
          <Image
            src={value.trim()}
            alt={label}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            unoptimized
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-300">
            <ImageIcon size={30} />
          </div>
        )}
      </div>
    </FormField>
  );
}
