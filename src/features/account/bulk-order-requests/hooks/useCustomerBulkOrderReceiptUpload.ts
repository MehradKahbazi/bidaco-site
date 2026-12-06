"use client";

import { useState } from "react";

import { uploadMyBulkOrderReceipt } from "../api/bulk-order-requests.api";
import type { UploadedCustomerReceipt } from "../types/bulk-order-request.types";

/**
 * Manages receipt image validation and customer upload state.
 *
 * @param requestId - Bulk order request identifier.
 * @returns Receipt state and upload handlers.
 */
export function useCustomerBulkOrderReceiptUpload(requestId: number) {
  const [receipt, setReceipt] = useState<UploadedCustomerReceipt | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  /**
   * Validates and uploads the selected receipt image.
   *
   * @param file - Selected image.
   * @returns Promise resolved after upload.
   */
  async function upload(file: File): Promise<void> {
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
      setReceipt(await uploadMyBulkOrderReceipt(requestId, file));
    } catch (uploadError) {
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "آپلود تصویر رسید با خطا مواجه شد.",
      );
    } finally {
      setUploading(false);
    }
  }

  /**
   * Clears the local receipt selection.
   *
   * @returns Nothing.
   */
  function clear(): void {
    setReceipt(null);
    setError("");
  }

  return {
    receipt,
    uploading,
    error,
    upload,
    clear,
  };
}
