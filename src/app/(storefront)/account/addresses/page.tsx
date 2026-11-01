"use client";

import { useEffect, useState } from "react";
import { MapPinned, Plus } from "lucide-react";

import AddressCard from "@/features/account/components/AddressCard";
import AddressForm from "@/features/account/components/AddressForm";
import EmptyState from "@/features/shared/components/EmptyState";
import DeleteAddressModal from "@/features/account/components/DeleteAddressModal";

import type {
  AddressFormValues,
  UserAddress,
} from "@/features/account/types/address.types";

const initialAddresses: UserAddress[] = [
  {
    id: "address-1",
    title: "خانه",
    recipientName: "مهراد",
    mobile: "09120000000",
    province: "البرز",
    city: "کرج",
    address: "خیابان نمونه، کوچه بهار، پلاک ۱۲، واحد ۳",
    postalCode: "1234567890",
    isDefault: true,
  },
  {
    id: "address-2",
    title: "محل کار",
    recipientName: "مهراد",
    mobile: "09120000000",
    province: "تهران",
    city: "تهران",
    address: "خیابان نمونه، ساختمان اداری، طبقه دوم",
    postalCode: "1234567891",
    isDefault: false,
  },
];

export default function AddressesPage() {
  const [addresses, setAddresses] = useState<UserAddress[]>(initialAddresses);
  const [editingAddress, setEditingAddress] = useState<UserAddress | null>(
    null,
  );
  const [addressToDelete, setAddressToDelete] = useState<UserAddress | null>(
    null,
  );
  const [isCreating, setIsCreating] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!notice) return;

    const timeout = setTimeout(() => {
      setNotice("");
    }, 3000);

    return () => clearTimeout(timeout);
  }, [notice]);

  function handleSave(values: AddressFormValues) {
    if (editingAddress) {
      setAddresses((current) =>
        current.map((address) =>
          address.id === editingAddress.id
            ? { ...address, ...values }
            : address,
        ),
      );

      setNotice("تغییرات آدرس اعمال شد.");
      setEditingAddress(null);
      return;
    }

    const newAddress: UserAddress = {
      ...values,
      id: crypto.randomUUID(),
      isDefault: addresses.length === 0,
    };

    setAddresses((current) => [...current, newAddress]);
    setNotice("آدرس جدید اضافه شد.");
    setIsCreating(false);
  }

  function handleDelete(id: string) {
    const target = addresses.find((address) => address.id === id);

    if (!target) return;

    setAddressToDelete(target);
  }

  function confirmDelete() {
    if (!addressToDelete) return;

    const target = addressToDelete;

    setAddresses((current) => {
      const remaining = current.filter((address) => address.id !== target.id);

      if (target.isDefault && remaining.length > 0) {
        return remaining.map((address, index) => ({
          ...address,
          isDefault: index === 0,
        }));
      }

      return remaining;
    });

    if (editingAddress?.id === target.id) {
      setEditingAddress(null);
    }

    setAddressToDelete(null);
    setNotice("آدرس حذف شد.");
  }

  function cancelDelete() {
    setAddressToDelete(null);
  }

  function handleSetDefault(id: string) {
    setAddresses((current) =>
      current.map((address) => ({
        ...address,
        isDefault: address.id === id,
      })),
    );

    setNotice("آدرس پیش‌فرض تغییر کرد.");
  }

  function startCreating() {
    setEditingAddress(null);
    setNotice("");
    setIsCreating(true);
  }

  function startEditing(address: UserAddress) {
    setIsCreating(false);
    setNotice("");
    setEditingAddress(address);
  }

  function cancelForm() {
    setIsCreating(false);
    setEditingAddress(null);
  }

  return (
    <div className="space-y-5">
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#edf4e9] text-[#123f35]">
            <MapPinned size={24} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#123f35]">آدرس‌های من</h2>

            <p className="mt-1 text-sm text-gray-500">
              آدرس‌های ارسال سفارش خود را مدیریت کنید.
            </p>
          </div>
        </div>

        {!isCreating && !editingAddress && (
          <button
            type="button"
            onClick={startCreating}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123f35] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1b5144]"
          >
            <Plus size={18} />
            افزودن آدرس
          </button>
        )}
      </section>

      <div
        className={`transition-opacity duration-500 ${
          notice ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        role="status"
        aria-live="polite"
      >
        <p className="rounded-xl bg-[#edf4e9] p-3 text-sm text-[#123f35]">
          {notice || "\u00A0"}
        </p>
      </div>

      {(isCreating || editingAddress) && (
        <AddressForm
          key={editingAddress?.id ?? "new-address"}
          initialAddress={editingAddress}
          onSave={handleSave}
          onCancel={cancelForm}
        />
      )}

      {addresses.length > 0 ? (
        <section className="grid gap-4 xl:grid-cols-2">
          {addresses.map((address) => (
            <AddressCard
              key={address.id}
              address={address}
              onEdit={startEditing}
              onDelete={handleDelete}
              onSetDefault={handleSetDefault}
            />
          ))}
        </section>
      ) : (
        !isCreating && (
          <EmptyState
            icon={MapPinned}
            title="هنوز آدرسی ثبت نکردی"
            description="برای ثبت سفارش، ابتدا یک آدرس ارسال اضافه کن تا سفارش‌هایت به مقصد موردنظرت ارسال شوند."
            actionLabel="ثبت اولین آدرس"
            actionHref="#add-address"
          />
        )
      )}

      {addresses.length === 0 && !isCreating && (
        <button
          id="add-address"
          type="button"
          onClick={startCreating}
          className="sr-only"
        >
          افزودن آدرس
        </button>
      )}
      <DeleteAddressModal
        isOpen={!!addressToDelete}
        addressTitle={addressToDelete?.title}
        onConfirm={confirmDelete}
        onClose={cancelDelete}
      />
    </div>
  );
}
