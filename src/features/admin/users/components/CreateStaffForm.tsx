"use client";

import { useState } from "react";

import { useCreateAdminStaff } from "../hooks/admin-users.mutations";

/**
 * Creates a new STAFF account.
 */
export default function CreateStaffForm({ onClose }: { onClose: () => void }) {
  const mutation = useCreateAdminStaff();

  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      await mutation.mutateAsync({
        ...(mobile.trim() ? { mobile: mobile.trim() } : {}),
        ...(email.trim() ? { email: email.trim() } : {}),
        password,
        ...(firstName.trim() ? { firstName: firstName.trim() } : {}),
        ...(lastName.trim() ? { lastName: lastName.trim() } : {}),
      });

      onClose();
    } catch {
      // Mutation error is rendered below the form.
    }
  }

  return (
    <form
      onSubmit={(event) => void handleSubmit(event)}
      className="space-y-4 rounded-2xl border border-[#dce8d6] bg-[#fbfdf9] p-4 sm:p-5"
    >
      <div>
        <h2 className="font-bold text-[#123f35]">ایجاد حساب کارمند</h2>
        <p className="mt-1 text-xs text-gray-500">
          حداقل یکی از شماره موبایل یا ایمیل باید وارد شود.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1.5 text-sm">
          <span className="text-gray-600">نام</span>
          <input
            value={firstName}
            onChange={(event) => setFirstName(event.target.value)}
            maxLength={100}
            className="min-h-11 w-full rounded-xl border border-[#eae9e3] bg-white px-3 outline-none focus:border-[#78936e]"
          />
        </label>

        <label className="space-y-1.5 text-sm">
          <span className="text-gray-600">نام خانوادگی</span>
          <input
            value={lastName}
            onChange={(event) => setLastName(event.target.value)}
            maxLength={100}
            className="min-h-11 w-full rounded-xl border border-[#eae9e3] bg-white px-3 outline-none focus:border-[#78936e]"
          />
        </label>

        <label className="space-y-1.5 text-sm">
          <span className="text-gray-600">شماره موبایل</span>
          <input
            value={mobile}
            onChange={(event) => setMobile(event.target.value)}
            inputMode="numeric"
            placeholder="09123456789"
            pattern="09[0-9]{9}"
            className="min-h-11 w-full rounded-xl border border-[#eae9e3] bg-white px-3 text-left outline-none focus:border-[#78936e]"
            dir="ltr"
          />
        </label>

        <label className="space-y-1.5 text-sm">
          <span className="text-gray-600">ایمیل</span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="staff@example.com"
            className="min-h-11 w-full rounded-xl border border-[#eae9e3] bg-white px-3 text-left outline-none focus:border-[#78936e]"
            dir="ltr"
          />
        </label>

        <label className="space-y-1.5 text-sm sm:col-span-2">
          <span className="text-gray-600">رمز عبور اولیه</span>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength={8}
            maxLength={128}
            required
            autoComplete="new-password"
            className="min-h-11 w-full rounded-xl border border-[#eae9e3] bg-white px-3 outline-none focus:border-[#78936e]"
            dir="ltr"
          />
          <span className="block text-xs text-gray-400">
            رمز عبور باید حداقل ۸ کاراکتر باشد.
          </span>
        </label>
      </div>

      {mutation.isError && (
        <p role="alert" className="text-sm text-red-600">
          {mutation.error instanceof Error
            ? mutation.error.message
            : "ایجاد حساب کارمند انجام نشد."}
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        <button
          type="submit"
          disabled={
            mutation.isPending ||
            (!mobile.trim() && !email.trim()) ||
            password.length < 8
          }
          className="rounded-xl bg-[#123f35] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1b5548] disabled:opacity-50"
        >
          {mutation.isPending ? "در حال ایجاد..." : "ایجاد حساب کارمند"}
        </button>

        <button
          type="button"
          onClick={onClose}
          disabled={mutation.isPending}
          className="rounded-xl border border-[#eae9e3] px-5 py-3 text-sm text-gray-600"
        >
          انصراف
        </button>
      </div>
    </form>
  );
}
