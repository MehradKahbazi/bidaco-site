import { MapPin, Pencil, Star, Trash2, UserRound } from "lucide-react";

import type { UserAddress } from "../types/address.types";

/**
 * Defines the properties required to render a saved address card.
 */
type AddressCardProps = {
  /** Address displayed by this card. */
  address: UserAddress;
  /** Opens the address form with the selected address. */
  onEdit: (address: UserAddress) => void;
  /** Requests deletion of the address with the supplied numeric ID. */
  onDelete: (id: number) => void;
  /** Requests making the address with the supplied ID the default address. */
  onSetDefault: (id: number) => void;
};

/**
 * Displays a saved delivery address and its available actions.
 *
 * @param props - Address data and action callbacks.
 * @returns The rendered address card.
 */
export default function AddressCard({
  address,
  onEdit,
  onDelete,
  onSetDefault,
}: AddressCardProps) {
  return (
    <article className="rounded-2xl border border-[#eae9e3] bg-white p-5 transition hover:border-[#d8dfd2]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="flex size-10 items-center justify-center rounded-xl bg-[#edf4e9] text-[#123f35]">
            <MapPin size={20} />
          </div>

          <div>
            <h3 className="font-bold text-gray-800">
              {address.title || "آدرس بدون عنوان"}
            </h3>
            {address.isDefault && (
              <span className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#123f35]">
                <Star size={13} className="fill-current" />
                آدرس پیش‌فرض
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onEdit(address)}
            aria-label={`ویرایش ${address.title || "آدرس"}`}
            className="flex size-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-[#edf4e9] hover:text-[#123f35]"
          >
            <Pencil size={17} />
          </button>

          <button
            type="button"
            onClick={() => onDelete(address.id)}
            aria-label={`حذف ${address.title || "آدرس"}`}
            className="flex size-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-red-50 hover:text-red-600"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>

      <div className="mt-5 space-y-3 text-sm text-gray-600">
        <p className="flex items-start gap-2 leading-7">
          <MapPin size={17} className="mt-1 shrink-0 text-gray-400" />
          <span>
            {address.province}، {address.city}، {address.address}
          </span>
        </p>

        <p className="flex items-center gap-2">
          <UserRound size={17} className="shrink-0 text-gray-400" />
          {address.recipientName}
        </p>

        <p dir="ltr" className="text-right">
          {address.mobile}
        </p>

        <p>
          <span className="text-gray-400">کد پستی: </span>
          {address.postalCode}
        </p>
      </div>

      {!address.isDefault && (
        <div className="mt-5 border-t border-[#eae9e3] pt-3">
          <button
            type="button"
            onClick={() => onSetDefault(address.id)}
            className="text-sm font-medium text-[#123f35] transition hover:underline"
          >
            انتخاب به‌عنوان آدرس پیش‌فرض
          </button>
        </div>
      )}
    </article>
  );
}
