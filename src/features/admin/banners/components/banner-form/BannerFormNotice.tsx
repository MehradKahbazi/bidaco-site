type BannerFormNoticeProps = {
  message: string;
};

/**
 * Displays form validation and submission feedback when a message exists.
 *
 * @param props - Current feedback message.
 * @returns A feedback element or null when no message is available.
 */
export default function BannerFormNotice({ message }: BannerFormNoticeProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      className="rounded-xl border border-[#dce8d5] bg-[#edf4e9] p-4 text-sm leading-7 text-[#456b3d]"
    >
      {message}
    </div>
  );
}
