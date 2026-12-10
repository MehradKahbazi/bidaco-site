"use client";

import { useState } from "react";
import {
  FileImage,
  LoaderCircle,
  Paperclip,
  Send,
  Upload,
  X,
} from "lucide-react";

import { useAddAdminBulkOrderPaymentEvidence } from "../hooks/bulk-order-requests.queries";
import { useBulkOrderReceiptUpload } from "../hooks/useBulkOrderReceiptUpload";

type BulkOrderPaymentEvidenceFormProps = {
  requestId: number;
  mediaBaseUrl: string;
};

/**
 * Resolves a media path to its public URL for receipt preview.
 *
 * @param path - Relative media path.
 * @param mediaBaseUrl - Public backend static directory URL.
 * @returns Absolute receipt image URL.
 */
function getReceiptPreviewUrl(path: string, mediaBaseUrl: string): string {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  if (!mediaBaseUrl) {
    return path;
  }

  return new URL(
    path.replace(/^\/+/, "").replace(/^static\//, ""),
    mediaBaseUrl,
  ).toString();
}

/**
 * Provides an administrator form for adding payment evidence.
 *
 * @param props - Request identifier and public media base URL.
 * @returns Payment evidence submission form.
 *
 * @remarks
 * The receipt is uploaded through the existing media library.
 * Only its Media ID is submitted with the evidence payload.
 * Only one receipt image is allowed for each bulk order request.
 */
export default function BulkOrderPaymentEvidenceForm({
  requestId,
  mediaBaseUrl,
}: BulkOrderPaymentEvidenceFormProps) {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [description, setDescription] = useState("");
  const [validationError, setValidationError] = useState("");

  const upload = useBulkOrderReceiptUpload();
  const addEvidence = useAddAdminBulkOrderPaymentEvidence();

  const isSubmitting = upload.uploading || addEvidence.isPending;

  const receiptPreviewUrl = upload.receipt
    ? getReceiptPreviewUrl(upload.receipt.path, mediaBaseUrl)
    : "";

  /**
   * Submits the administrator's payment evidence.
   *
   * @param event - Form submission event.
   * @returns Nothing.
   */
  function handleSubmit(event: React.FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const normalizedTrackingNumber = trackingNumber.trim();
    const normalizedDescription = description.trim();

    if (!normalizedTrackingNumber && !upload.receipt) {
      setValidationError("شماره پیگیری یا تصویر رسید پرداخت را وارد کنید.");
      return;
    }

    setValidationError("");

    addEvidence.mutate(
      {
        requestId,
        payload: {
          ...(normalizedTrackingNumber
            ? { trackingNumber: normalizedTrackingNumber }
            : {}),
          ...(upload.receipt ? { receiptMediaId: upload.receipt.id } : {}),
          ...(normalizedDescription
            ? { description: normalizedDescription }
            : {}),
        },
      },
      {
        onSuccess: () => {
          setTrackingNumber("");
          setDescription("");
          upload.clearReceipt();
        },
      },
    );
  }

  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
      <div className="mb-5 flex items-center gap-2">
        <Paperclip size={18} className="text-[#78936e]" />
        <h2 className="font-bold text-gray-800">ثبت مدرک پرداخت توسط ادمین</h2>
      </div>

      <div className="mb-5 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-3">
        <FileImage size={18} className="mt-0.5 shrink-0 text-amber-700" />
        <p className="text-sm leading-6 text-amber-800">
          برای هر درخواست فقط امکان آپلود یک تصویر رسید وجود دارد؛ لطفاً تمام
          فیش‌ها را در یک تصویر قرار دهید.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="admin-payment-tracking-number"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            شماره پیگیری پرداخت
          </label>

          <input
            id="admin-payment-tracking-number"
            value={trackingNumber}
            onChange={(event) => setTrackingNumber(event.target.value)}
            maxLength={150}
            disabled={isSubmitting}
            dir="ltr"
            placeholder="Payment tracking number"
            className="h-11 w-full rounded-xl border border-[#eae9e3] px-3 text-left text-sm outline-none transition focus:border-[#78936e] disabled:cursor-not-allowed disabled:bg-gray-50"
          />
        </div>

        <div>
          <label
            htmlFor="admin-payment-description"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            توضیحات
          </label>

          <textarea
            id="admin-payment-description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows={3}
            disabled={isSubmitting}
            placeholder="توضیحات تکمیلی درباره پرداخت..."
            className="w-full resize-y rounded-xl border border-[#eae9e3] px-3 py-2.5 text-sm leading-6 outline-none transition focus:border-[#78936e] disabled:cursor-not-allowed disabled:bg-gray-50"
          />
        </div>

        <div>
          <p className="mb-2 text-sm font-medium text-gray-700">
            تصویر رسید پرداخت
          </p>

          {upload.receipt ? (
            <div className="flex flex-wrap items-center gap-3 rounded-xl border border-[#eae9e3] p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={receiptPreviewUrl}
                alt="پیش‌نمایش رسید پرداخت"
                className="size-16 rounded-lg border border-[#eae9e3] object-cover"
              />

              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-gray-700">
                  تصویر رسید آپلود شد
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  شناسه فایل: {upload.receipt.id.toLocaleString("fa-IR")}
                </p>
              </div>

              <button
                type="button"
                onClick={upload.clearReceipt}
                disabled={isSubmitting}
                className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                aria-label="حذف رسید انتخاب‌شده"
              >
                <X size={17} />
              </button>
            </div>
          ) : (
            <label className="flex min-h-24 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[#d6dfd0] bg-[#fafbf8] px-4 py-5 text-center transition hover:bg-[#edf4e9] has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50">
              {upload.uploading ? (
                <LoaderCircle
                  size={22}
                  className="animate-spin text-[#456b50]"
                />
              ) : (
                <Upload size={22} className="text-[#78936e]" />
              )}

              <span className="text-sm font-medium text-[#456b50]">
                {upload.uploading
                  ? "در حال آپلود تصویر..."
                  : "انتخاب و آپلود تصویر رسید"}
              </span>

              <span className="text-xs text-gray-400">
                JPEG، PNG، WebP یا GIF · حداکثر ۵ مگابایت
              </span>

              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                disabled={isSubmitting}
                className="hidden"
                onChange={(event) => {
                  const file = event.currentTarget.files?.[0];

                  if (file) {
                    void upload.uploadReceipt(file);
                  }

                  event.currentTarget.value = "";
                }}
              />
            </label>
          )}
        </div>

        {(validationError || upload.error || addEvidence.error) && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm leading-6 text-red-600">
            {validationError || upload.error || addEvidence.error?.message}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#123f35] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1b5548] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? (
            <LoaderCircle size={17} className="animate-spin" />
          ) : (
            <Send size={16} />
          )}
          ثبت مدرک پرداخت
        </button>
      </form>
    </section>
  );
}
