import Link from "next/link";
import { ShoppingBag, MapPin, UserRound, ArrowLeft } from "lucide-react";

import ProfileForm from "@/features/account/components/ProfileForm";
import { requireAuthUser } from "@/lib/auth/server";

/**
 * Account dashboard page.
 *
 * Loads the authenticated user's profile from the server and displays
 * account navigation shortcuts and the profile form.
 *
 * Authentication is enforced by the account layout as well, but this
 * page retrieves the user data required for its own content.
 *
 * @returns The authenticated user's account dashboard.
 */
export default async function AccountPage() {
  const user = await requireAuthUser();

  const profile = {
    firstName: user.firstName ?? "",
    lastName: user.lastName ?? "",
    mobile: user.mobile ?? "",
    email: user.email ?? "",
  };

  const summaries = [
    {
      title: "سفارش‌های من",
      description: "پیگیری و مشاهده سفارش‌ها",
      href: "/account/orders",
      icon: ShoppingBag,
    },
    {
      title: "آدرس‌های من",
      description: "مدیریت آدرس‌های ارسال",
      href: "/account/addresses",
      icon: MapPin,
    },
  ];

  const displayName =
    [profile.firstName, profile.lastName].filter(Boolean).join(" ") ||
    profile.email ||
    profile.mobile ||
    "کاربر گرامی";

  return (
    <div className="space-y-5">
      <section className="rounded-2xl bg-gradient-to-l from-[#edf4e9] to-[#f3f5ed] p-5 sm:p-7">
        <div className="flex items-center gap-4">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white text-[#123f35]">
            <UserRound size={28} />
          </div>

          <div className="min-w-0">
            <p className="text-sm text-gray-600">خوش آمدید</p>

            <h2 className="mt-1 break-words text-xl font-bold text-[#123f35]">
              {displayName}
            </h2>

            <p className="mt-1 text-sm text-gray-600">
              اطلاعات حساب خود را مدیریت کنید.
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        {summaries.map(({ title, description, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="group flex items-center gap-3 rounded-2xl border border-[#eae9e3] bg-white p-4 transition hover:border-[#123f35]/30 hover:shadow-sm"
          >
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#edf4e9] text-[#123f35]">
              <Icon size={21} />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-gray-800">{title}</h3>
              <p className="mt-1 text-xs text-gray-500">{description}</p>
            </div>

            <ArrowLeft
              size={18}
              className="shrink-0 text-gray-400 transition group-hover:text-[#123f35]"
            />
          </Link>
        ))}
      </section>

      <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-7">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-[#123f35]">اطلاعات شخصی</h2>

          <p className="mt-1 text-sm text-gray-500">
            اطلاعات خود را بررسی و ویرایش کنید.
          </p>
        </div>

        <ProfileForm initialData={profile} />
      </section>
    </div>
  );
}
