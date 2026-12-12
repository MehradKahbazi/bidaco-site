type DiscountFormFeedbackProps = {
  error: string;
  notice: string;
};

/**
 * Displays form submission errors and success messages.
 *
 * @param props - Current feedback messages.
 * @returns Feedback messages or null.
 */
export default function DiscountFormFeedback({
  error,
  notice,
}: DiscountFormFeedbackProps) {
  if (!error && !notice) return null;

  return (
    <>
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {notice && (
        <div
          role="status"
          className="rounded-xl border border-green-100 bg-green-50 px-4 py-3 text-sm text-green-800"
        >
          {notice}
        </div>
      )}
    </>
  );
}
