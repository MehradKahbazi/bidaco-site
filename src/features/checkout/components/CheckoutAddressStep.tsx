import Link from "next/link";

import type { UserAddress } from "@/features/account/types/address.types";

/**
 * Props accepted by the checkout address selection step.
 */
type CheckoutAddressStepProps = {
  /** Saved addresses belonging to the authenticated customer. */
  addresses: UserAddress[];

  /** Identifier of the currently selected address. */
  selectedAddressId: number | null;

  /** Determines whether an online order requires a delivery address. */
  requiresAddress: boolean;

  /** Indicates whether saved addresses are being loaded. */
  isLoading: boolean;

  /** Called when the customer selects a saved address. */
  onChange: (addressId: number) => void;

  /** Called when the customer proceeds to the next checkout step. */
  onContinue: () => void;
};

/**
 * Displays saved addresses and allows the customer to select a delivery
 * address for the online order.
 *
 * @param props - Address selection component properties.
 * @returns The address selection step.
 *
 * @remarks
 * Bulk-only checkout does not require a delivery address at this stage.
 * Online orders must use an address previously saved to the customer account.
 */
export default function CheckoutAddressStep({
  addresses,
  selectedAddressId,
  requiresAddress,
  isLoading,
  onChange,
  onContinue,
}: CheckoutAddressStepProps) {
  const selectedAddress = addresses.find(
    (address) => address.id === selectedAddressId,
  );

  if (!requiresAddress) {
    return (
      <div className="space-y-5">
        <div>
          <h2 className="text-lg font-bold text-[#123f35]">
            ثبت درخواست خرید عمده
          </h2>

          <p className="mt-2 text-sm leading-7 text-[#777970]">
            تمام اقلام سبد خرید از نوع خرید عمده هستند. برای ثبت درخواست عمده در
            این مرحله نیازی به انتخاب آدرس تحویل نیست.
          </p>
        </div>

        <div className="rounded-xl border border-[#dce8d9] bg-[#edf4e9] p-4 text-sm leading-7 text-[#365746]">
          پس از ثبت درخواست، هماهنگی و پرداخت آن خارج از سایت انجام می‌شود.
        </div>

        <div className="flex justify-end border-t border-[#eae9e3] pt-5">
          <button
            type="button"
            onClick={onContinue}
            className="min-h-12 w-full rounded-xl bg-[#123f35] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1b5548] sm:w-auto"
          >
            ادامه و بررسی درخواست
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold text-[#123f35]">آدرس تحویل سفارش</h2>

        <p className="mt-1 text-sm leading-6 text-[#777970]">
          یکی از آدرس‌های ذخیره‌شده خود را برای تحویل سفارش آنلاین انتخاب کن.
        </p>
      </div>

      {isLoading ? (
        <div className="rounded-xl border border-[#eae9e3] px-4 py-8 text-center text-sm text-[#777970]">
          در حال دریافت آدرس‌ها...
        </div>
      ) : addresses.length === 0 ? (
        <div className="space-y-4 rounded-xl border border-[#eae9e3] p-5 text-center">
          <p className="text-sm leading-7 text-[#777970]">
            هنوز آدرسی ثبت نکرده‌ای. برای ادامه سفارش آنلاین ابتدا یک آدرس ذخیره
            کن.
          </p>

          <Link
            href="/account/addresses"
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#123f35] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1b5548]"
          >
            مدیریت آدرس‌ها
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {addresses.map((address) => {
            const selected = address.id === selectedAddressId;

            return (
              <button
                key={address.id}
                type="button"
                onClick={() => onChange(address.id)}
                aria-pressed={selected}
                className={`w-full rounded-2xl border p-4 text-right transition-colors ${
                  selected
                    ? "border-[#123f35] bg-[#edf4e9]"
                    : "border-[#eae9e3] bg-white hover:border-[#c6d4c5]"
                }`}
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="font-semibold text-[#303b32]">
                    {address.title || "آدرس تحویل"}
                  </span>

                  <span
                    className={`size-4 shrink-0 rounded-full border ${
                      selected
                        ? "border-[5px] border-[#123f35]"
                        : "border border-[#d7d9d0]"
                    }`}
                  />
                </span>

                {address.isDefault && (
                  <span className="mt-2 inline-flex rounded-full bg-white px-2.5 py-1 text-xs font-medium text-[#365746]">
                    آدرس پیش‌فرض
                  </span>
                )}

                <span className="mt-3 block text-sm font-medium text-[#303b32]">
                  {address.recipientName} - {address.mobile}
                </span>

                <span className="mt-1 block text-sm leading-7 text-[#777970]">
                  {address.province}، {address.city}، {address.address}
                </span>

                <span className="mt-1 block text-xs text-[#777970]">
                  کد پستی: {address.postalCode}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {selectedAddress && (
        <div className="rounded-xl bg-[#f8f8f4] p-3 text-xs leading-6 text-[#62675f]">
          آدرس انتخاب‌شده برای سفارش آنلاین استفاده می‌شود. آیتم‌های عمده
          به‌صورت درخواست جداگانه ثبت خواهند شد.
        </div>
      )}

      <div className="flex justify-end border-t border-[#eae9e3] pt-5">
        <button
          type="button"
          disabled={isLoading || !selectedAddress}
          onClick={onContinue}
          className="min-h-12 w-full rounded-xl bg-[#123f35] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1b5548] disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
        >
          ادامه و بررسی سفارش
        </button>
      </div>
    </div>
  );
}
