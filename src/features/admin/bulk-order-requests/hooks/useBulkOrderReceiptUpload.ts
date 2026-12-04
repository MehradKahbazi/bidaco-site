"use client";

import { useCallback, useState } from "react";

type MediaUploadResponse = {
  success?: boolean;
  message?: string;
  data?: {
    id: number;
    path: string;
  };
};

type UploadedBulkOrderReceipt = {
  id: number;
  path: string;
};

/**
 * Handles receipt image uploads through the existing admin media endpoint.
 *
 * @returns Upload state, uploaded media information, and upload handler.
 *
 * @remarks
 * The endpoint creates a reusable Media record.
 * The returned media ID is submitted with the payment evidence.
 */
export function useBulkOrderReceiptUpload() {
  const [uploading, setUploading] = useState(false);
  const [receipt, setReceipt] = useState<UploadedBulkOrderReceipt | null>(null);
  const [error, setError] = useState("");

  /**
   * Uploads a receipt image to the existing media library.
   *
   * @param file - Receipt image selected by the administrator.
   * @returns Promise resolved after upload or validation failure.
   */
  const uploadReceipt = useCallback(async (file: File): Promise<void> => {
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];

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
        throw new Error(result?.message ?? "آپلود تصویر رسید با خطا مواجه شد.");
      }

      setReceipt({
        id: result.data.id,
        path: result.data.path,
      });
    } catch (uploadError) {
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "آپلود تصویر رسید با خطا مواجه شد.",
      );
    } finally {
      setUploading(false);
    }
  }, []);

  /**
   * Clears the selected receipt reference from the form.
   *
   * @returns Nothing.
   *
   * @remarks
   * This only clears the local selection.
   * It does not delete the uploaded Media record.
   */
  const clearReceipt = useCallback((): void => {
    setReceipt(null);
    setError("");
  }, []);

  return {
    uploading,
    receipt,
    error,
    uploadReceipt,
    clearReceipt,
  };
}
