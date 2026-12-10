"use client";

import { useState, type FormEvent } from "react";
import {
  FileImage,
  LoaderCircle,
  Paperclip,
  Send,
  Upload,
  X,
} from "lucide-react";

import { useSubmitMyBulkOrderPaymentEvidence } from "../hooks/bulk-order-requests.queries";
import { useCustomerBulkOrderReceiptUpload } from "../hooks/useCustomerBulkOrderReceiptUpload";

type Props = {
  requestId: number;
};

/**
 * Allows a customer to submit a transfer reference and/or receipt image.
 *
 * @param props - Bulk order request identifier.
 * @returns Customer payment evidence form.
 *
 * @remarks
 * Only one receipt image can be submitted for each bulk order request.
 * Customers must combine all payment slips into a single image before uploading.
 */
export default function BulkOrderPaymentEvidenceForm({ requestId }: Props) {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [description, setDescription] = useState("");
  const [validationError, setValidationError] = useState("");

  const upload = useCustomerBulkOrderReceiptUpload(requestId);
  const submitEvidence = useSubmitMyBulkOrderPaymentEvidence();

  const isSubmitting = upload.uploading || submitEvidence.isPending;

  /**
   * Submits the uploaded receipt reference and optional tracking details.
   *
   * @param event - Form submission event.
   * @returns Nothing.
   */
  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    const tracking = trackingNumber.trim();
    const trimmedDescription = description.trim();

    if (!tracking && !upload.receipt) {
      setValidationError("شماره پیگیری یا تصویر رسید را وارد کنید.");
      return;
    }

    if (isSubmitting) {
      return;
    }

    setValidationError("");

    submitEvidence.mutate(
      {
        requestId,
        payload: {
          ...(tracking ? { trackingNumber: tracking } : {}),
          ...(upload.receipt ? { receiptMediaId: upload.receipt.id } : {}),
          ...(trimmedDescription ? { description: trimmedDescription } : {}),
        },
      },
      {
        onSuccess: () => {
          setTrackingNumber("");
          setDescription("");
          upload.clear();
        },
      },
    );
  }

  return (
    <section className="rounded-2xl border border-[#dce8d6] bg-white p-5 sm:p-6">
      <div className="mb-5 flex items-center gap-2">
        <Paperclip size={18} className="text-[#78936e]" />

        <div>
          <h2 className="font-bold text-[#123f35]">ثبت اطلاعات پرداخت</h2>

          <p className="mt-1 text-xs leading-6 text-gray-500">
            شماره پیگیری یا تصویر رسید کافی است؛ می‌توانید هر دو را ثبت کنید.
          </p>
        </div>
      </div>

      <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 px-3 py-3">
        <p className="text-xs leading-6 text-amber-800">
          برای هر درخواست فقط امکان آپلود یک تصویر رسید وجود دارد. لطفاً تمام
          فیش‌های پرداخت را در یک تصویر قرار دهید و سپس آن را بارگذاری کنید.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="customer-bulk-tracking"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            شماره پیگیری / شناسه واریز
          </label>

          <input
            id="customer-bulk-tracking"
            value={trackingNumber}
            onChange={(event) => {
              setTrackingNumber(event.target.value);
              setValidationError("");
            }}
            maxLength={150}
            dir="ltr"
            placeholder="شماره پیگیری بانکی"
            disabled={isSubmitting}
            className="h-11 w-full rounded-xl border border-[#eae9e3] px-3 text-left text-sm outline-none focus:border-[#78936e] disabled:cursor-not-allowed disabled:bg-gray-50"
          />
        </div>

        <div>
          <label
            htmlFor="customer-bulk-description"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            توضیحات (اختیاری)
          </label>

          <textarea
            id="customer-bulk-description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows={3}
            maxLength={1000}
            disabled={isSubmitting}
            placeholder="در صورت نیاز توضیحات پرداخت را بنویسید..."
            className="w-full resize-y rounded-xl border border-[#eae9e3] px-3 py-2.5 text-sm leading-6 outline-none focus:border-[#78936e] disabled:cursor-not-allowed disabled:bg-gray-50"
          />
        </div>

        <div>
          <p className="mb-2 text-sm font-medium text-gray-700">
            تصویر رسید پرداخت
          </p>

          {upload.receipt ? (
            <div className="flex items-center justify-between gap-3 rounded-xl border border-[#dce8d6] bg-[#f7faf5] p-3">
              <div className="flex min-w-0 items-center gap-2 text-sm text-[#315b3d]">
                <FileImage size={18} />

                <span className="truncate">تصویر رسید با موفقیت آپلود شد.</span>
              </div>

              <button
                type="button"
                onClick={upload.clear}
                disabled={isSubmitting}
                className="rounded-lg p-2 text-gray-500 hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
                aria-label="حذف تصویر انتخاب‌شده"
              >
                <X size={17} />
              </button>
            </div>
          ) : (
            <label className="flex min-h-24 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[#cbd8c5] bg-[#fafbf8] px-4 py-5 text-center text-sm text-gray-600 hover:bg-[#f4f7f1]">
              {upload.uploading ? (
                <LoaderCircle className="animate-spin" size={21} />
              ) : (
                <Upload size={21} className="text-[#78936e]" />
              )}

              <span>
                {upload.uploading ? "در حال آپلود..." : "انتخاب تصویر رسید"}
              </span>

              <span className="text-xs text-gray-400">
                JPEG، PNG، WebP یا GIF — حداکثر ۵ مگابایت
              </span>

              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                className="sr-only"
                disabled={isSubmitting}
                onChange={(event) => {
                  const file = event.target.files?.[0];

                  if (file) {
                    void upload.upload(file);
                  }

                  event.currentTarget.value = "";
                }}
              />
            </label>
          )}

          {upload.error && (
            <p role="alert" className="mt-2 text-xs text-red-600">
              {upload.error}
            </p>
          )}
        </div>

        {(validationError || submitEvidence.error) && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700"
          >
            {validationError || submitEvidence.error?.message}
          </p>
        )}

        {submitEvidence.isSuccess && (
          <p
            role="status"
            className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700"
          >
            اطلاعات پرداخت با موفقیت ثبت شد.
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#123f35] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1b5548] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          {submitEvidence.isPending ? (
            <LoaderCircle size={17} className="animate-spin" />
          ) : (
            <Send size={17} />
          )}
          ثبت اطلاعات پرداخت
        </button>
      </form>
    </section>
  );
}
