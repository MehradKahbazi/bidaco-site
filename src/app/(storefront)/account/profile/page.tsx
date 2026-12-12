import { KeyRound, UserRound } from "lucide-react";

import ProfileForm from "@/features/account/components/ProfileForm";
import ChangePasswordForm from "@/features/account/components/ChangePasswordForm";
import { requireAuthUser } from "@/lib/auth/server";

/**
 * Renders the authenticated customer's profile management page.
 *
 * @returns Customer profile and account security sections.
 */
export default async function ProfilePage() {
  const user = await requireAuthUser();

  const initialData = {
    firstName: user.firstName ?? "",
    lastName: user.lastName ?? "",
    mobile: user.mobile ?? "",
    email: user.email ?? "",
  };

  return (
    <main className="space-y-6" dir="rtl">
      {/* Page heading */}
      <section>
        <h1 className="text-xl font-extrabold text-[#123f35] sm:text-2xl">
          اطلاعات حساب کاربری
        </h1>

        <p className="mt-2 text-sm leading-7 text-gray-500">
          اطلاعات شخصی و تنظیمات امنیتی حساب خود را مدیریت کنید.
        </p>
      </section>

      {/* Personal information */}
      <section className="overflow-hidden rounded-2xl border border-[#eae9e3] bg-white">
        <div className="flex items-center gap-3 border-b border-[#eae9e3] p-5 sm:p-6">
          <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#edf4e9] text-[#123f35]">
            <UserRound size={23} strokeWidth={1.7} />
          </div>

          <div>
            <h2 className="font-bold text-[#123f35]">مشخصات فردی</h2>

            <p className="mt-1 text-xs text-gray-400">
              اطلاعات پایه حساب کاربری خود را ویرایش کنید.
            </p>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <ProfileForm initialData={initialData} />
        </div>
      </section>

      {/* Account security */}
      <section className="overflow-hidden rounded-2xl border border-[#eae9e3] bg-white">
        <div className="flex items-center gap-3 border-b border-[#eae9e3] p-5 sm:p-6">
          <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#edf4e9] text-[#123f35]">
            <KeyRound size={23} strokeWidth={1.7} />
          </div>

          <div>
            <h2 className="font-bold text-[#123f35]">امنیت حساب کاربری</h2>

            <p className="mt-1 text-xs text-gray-400">
              رمز عبور حساب خود را مدیریت کنید.
            </p>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <ChangePasswordForm />
        </div>
      </section>
    </main>
  );
}
