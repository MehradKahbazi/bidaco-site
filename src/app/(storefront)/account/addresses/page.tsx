"use client";

import { useEffect, useState } from "react";
import { MapPinned, Plus, RefreshCw } from "lucide-react";

import AddressCard from "@/features/account/components/AddressCard";
import AddressForm from "@/features/account/components/AddressForm";
import DeleteAddressModal from "@/features/account/components/DeleteAddressModal";

import {
  useAddresses,
  useCreateAddress,
  useDeleteAddress,
  useSetDefaultAddress,
  useUpdateAddress,
} from "@/features/account/hooks/addresses.queries";

import type {
  AddressFormValues,
  UserAddress,
} from "@/features/account/types/address.types";

/**
 * Converts an unknown request error into a user-readable Persian message.
 *
 * @param error - Error returned by a query or mutation.
 * @returns A readable error message.
 */
function getErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  return "خطایی در ارتباط با سرور رخ داد. لطفاً دوباره تلاش کنید.";
}

/**
 * Renders the authenticated user's saved address management page.
 *
 * @remarks
 * Address data is loaded and persisted through the account address API.
 * The page does not keep a separate local copy of the address list.
 *
 * When the address form is open, the address list and empty state are hidden.
 *
 * @returns The address management interface.
 */
export default function AddressesPage() {
  const addressesQuery = useAddresses();

  const createAddressMutation = useCreateAddress();
  const updateAddressMutation = useUpdateAddress();
  const deleteAddressMutation = useDeleteAddress();
  const setDefaultAddressMutation = useSetDefaultAddress();

  const [editingAddress, setEditingAddress] = useState<UserAddress | null>(
    null,
  );
  const [addressToDelete, setAddressToDelete] = useState<UserAddress | null>(
    null,
  );
  const [isCreating, setIsCreating] = useState(false);
  const [notice, setNotice] = useState("");
  const [saveError, setSaveError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const addresses = addressesQuery.data ?? [];

  const isSaving =
    createAddressMutation.isPending || updateAddressMutation.isPending;

  const isFormOpen = isCreating || editingAddress !== null;

  /**
   * Automatically clears success messages after three seconds.
   */
  useEffect(() => {
    if (!notice) return;

    const timeout = setTimeout(() => {
      setNotice("");
    }, 3000);

    return () => clearTimeout(timeout);
  }, [notice]);

  /**
   * Saves a new address or updates the address currently being edited.
   *
   * @param values - Validated values submitted by the address form.
   */
  async function handleSave(values: AddressFormValues) {
    setSaveError(null);
    setActionError(null);

    try {
      if (editingAddress) {
        await updateAddressMutation.mutateAsync({
          id: editingAddress.id,
          values,
        });

        setNotice("تغییرات آدرس با موفقیت ذخیره شد.");
        setEditingAddress(null);
        return;
      }

      await createAddressMutation.mutateAsync(values);

      setNotice("آدرس جدید با موفقیت اضافه شد.");
      setIsCreating(false);
    } catch (error) {
      setSaveError(getErrorMessage(error));
    }
  }

  /**
   * Opens the deletion confirmation modal for the selected address.
   *
   * @param id - Numeric ID of the address to delete.
   */
  function handleDelete(id: number) {
    const target = addresses.find((address) => address.id === id);

    if (!target) return;

    setActionError(null);
    setAddressToDelete(target);
  }

  /**
   * Deletes the address selected in the confirmation modal.
   *
   * @remarks
   * The backend is responsible for promoting another address when
   * the deleted address was the default address.
   */
  async function confirmDelete() {
    if (!addressToDelete || deleteAddressMutation.isPending) return;

    setActionError(null);

    try {
      await deleteAddressMutation.mutateAsync(addressToDelete.id);

      setAddressToDelete(null);
      setNotice("آدرس با موفقیت حذف شد.");

      if (editingAddress?.id === addressToDelete.id) {
        setEditingAddress(null);
      }
    } catch (error) {
      setActionError(getErrorMessage(error));
    }
  }

  /**
   * Closes the deletion confirmation modal without deleting the address.
   */
  function cancelDelete() {
    if (deleteAddressMutation.isPending) return;

    setAddressToDelete(null);
  }

  /**
   * Makes the selected address the user's default address.
   *
   * @param id - Numeric ID of the address to make default.
   */
  async function handleSetDefault(id: number) {
    setActionError(null);
    setNotice("");

    try {
      await setDefaultAddressMutation.mutateAsync(id);
      setNotice("آدرس پیش‌فرض با موفقیت تغییر کرد.");
    } catch (error) {
      setActionError(getErrorMessage(error));
    }
  }

  /**
   * Opens the form for creating a new address.
   */
  function startCreating() {
    setEditingAddress(null);
    setSaveError(null);
    setActionError(null);
    setNotice("");
    setIsCreating(true);
  }

  /**
   * Opens the form for editing an existing address.
   *
   * @param address - Address selected for editing.
   */
  function startEditing(address: UserAddress) {
    setIsCreating(false);
    setSaveError(null);
    setActionError(null);
    setNotice("");
    setEditingAddress(address);
  }

  /**
   * Closes the address form and clears its current mode.
   */
  function cancelForm() {
    if (isSaving) return;

    setIsCreating(false);
    setEditingAddress(null);
    setSaveError(null);
  }

  /**
   * Retries loading the address list after a query failure.
   */
  function retryLoadingAddresses() {
    void addressesQuery.refetch();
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

        {!isFormOpen && (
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

      {notice && (
        <p
          role="status"
          aria-live="polite"
          className="rounded-xl bg-[#edf4e9] p-3 text-sm text-[#123f35]"
        >
          {notice}
        </p>
      )}

      {actionError && (
        <p
          role="alert"
          className="rounded-xl bg-red-50 p-3 text-sm text-red-700"
        >
          {actionError}
        </p>
      )}

      {isFormOpen && (
        <AddressForm
          key={editingAddress?.id ?? "new-address"}
          initialAddress={editingAddress}
          onSave={handleSave}
          onCancel={cancelForm}
          isSubmitting={isSaving}
          error={saveError}
        />
      )}

      {!isFormOpen &&
        (addressesQuery.isPending ? (
          <div
            role="status"
            aria-live="polite"
            className="flex min-h-48 items-center justify-center rounded-2xl border border-[#eae9e3] bg-white"
          >
            <div className="flex items-center gap-3 text-sm text-gray-500">
              <span className="size-5 animate-spin rounded-full border-2 border-[#123f35] border-t-transparent" />
              در حال دریافت آدرس‌ها...
            </div>
          </div>
        ) : addressesQuery.isError ? (
          <div
            role="alert"
            className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-red-100 bg-white px-5 py-10 text-center"
          >
            <p className="text-sm leading-7 text-red-700">
              {getErrorMessage(addressesQuery.error)}
            </p>

            <button
              type="button"
              onClick={retryLoadingAddresses}
              disabled={addressesQuery.isFetching}
              className="inline-flex items-center gap-2 rounded-xl bg-[#123f35] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1b5144] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <RefreshCw
                size={16}
                className={addressesQuery.isFetching ? "animate-spin" : ""}
              />
              تلاش مجدد
            </button>
          </div>
        ) : addresses.length > 0 ? (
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
          <section className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#d9ded5] bg-white px-5 py-12 text-center">
            <div className="flex size-16 items-center justify-center rounded-2xl bg-[#edf4e9] text-[#123f35]">
              <MapPinned size={30} />
            </div>

            <h3 className="mt-5 text-base font-bold text-[#123f35]">
              هنوز آدرسی ثبت نکردی
            </h3>

            <p className="mt-2 max-w-md text-sm leading-7 text-gray-500">
              برای ثبت سفارش، ابتدا یک آدرس ارسال اضافه کن تا سفارش‌هایت به مقصد
              موردنظرت ارسال شوند.
            </p>

            <button
              type="button"
              onClick={startCreating}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#123f35] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1b5144]"
            >
              <Plus size={18} />
              ثبت اولین آدرس
            </button>
          </section>
        ))}

      <DeleteAddressModal
        isOpen={!!addressToDelete}
        addressTitle={addressToDelete?.title ?? undefined}
        onConfirm={confirmDelete}
        onClose={cancelDelete}
        isPending={deleteAddressMutation.isPending}
      />
    </div>
  );
}
