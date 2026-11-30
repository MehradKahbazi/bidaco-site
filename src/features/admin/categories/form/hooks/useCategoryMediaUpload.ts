"use client";

import { useCallback, useState } from "react";

import type {
  CategoryFormValues,
  UpdateCategoryFormField,
} from "../types/category-form.types";

type UseCategoryMediaUploadProps = {
  updateField: UpdateCategoryFormField;
  setError: (message: string) => void;
};

type MediaUploadResponse = {
  success?: boolean;
  message?: string;
  data?: {
    id: number;
    path: string;
  };
};

/**
 * Handles category image uploads through the authenticated media BFF.
 *
 * @param props - Category form field updater and error setter.
 * @returns Upload state and the image upload handler.
 */
export function useCategoryMediaUpload({
  updateField,
  setError,
}: UseCategoryMediaUploadProps) {
  const [uploading, setUploading] = useState(false);

  /**
   * Uploads one image and stores its relative media path in the form.
   *
   * @param file - Image selected by the administrator.
   */
  const uploadMedia = useCallback(
    async (file: File): Promise<void> => {
      const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp",
        "image/gif",
      ];

      if (!allowedTypes.includes(file.type)) {
        setError("فرمت تصویر باید JPEG، PNG، WebP یا GIF باشد.");
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        setError("حجم تصویر نمی‌تواند بیشتر از ۵ مگابایت باشد.");
        return;
      }

      setUploading(true);
      setError("");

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
          .catch(() => null)) as MediaUploadResponse | null;

        if (!response.ok || !result?.data?.id || !result.data.path) {
          throw new Error(result?.message ?? "آپلود تصویر با خطا مواجه شد.");
        }

        updateField("image", result.data.path);
      } catch (uploadError) {
        setError(
          uploadError instanceof Error
            ? uploadError.message
            : "آپلود تصویر با خطا مواجه شد.",
        );
      } finally {
        setUploading(false);
      }
    },
    [setError, updateField],
  );

  return {
    uploading,
    uploadMedia,
  };
}
