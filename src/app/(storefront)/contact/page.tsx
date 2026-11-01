"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock3,
  Send,
  MessageCircle,
  ArrowLeft,
  Share2,
} from "lucide-react";

const contactMethods = [
  {
    icon: Phone,
    title: "تماس تلفنی",
    value: "۰۲۱-۱۲۳۴۵۶۷۸",
    description: "پاسخ‌گویی در ساعات کاری",
  },
  {
    icon: Mail,
    title: "ایمیل",
    value: "info@bidako.ir",
    description: "برای ارسال درخواست و پیشنهاد",
  },
  {
    icon: MapPin,
    title: "نشانی",
    value: "نشانی دفتر مرکزی",
    description: "آدرس دقیق مجموعه",
  },
];

export default function ContactPage() {
  const [message, setMessage] = useState("");

  function handleSubmit(formData: FormData) {
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    console.log("Contact form:", data);
    setMessage("پیام شما ثبت شد. این فرم در حال حاضر نمایشی است.");
  }

  return (
    <main className="min-h-screen bg-[#fffefb] text-gray-800">
      {/* Hero */}
      <section className="bg-[#edf4e9]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <p className="text-sm font-medium text-[#78936e]">
            خانه / تماس با ما
          </p>

          <h1 className="mt-4 text-3xl font-bold text-[#123f35] sm:text-4xl">
            با ما در ارتباط باشید
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-8 text-gray-600 sm:text-base">
            اگر سؤال، پیشنهاد یا انتقادی دارید، خوشحال می‌شویم از شما بشنویم.
            تیم بیداکو آماده پاسخ‌گویی به شماست.
          </p>
        </div>
      </section>

      {/* Contact content */}
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1fr)_380px] lg:px-8">
        {/* Form */}
        <div className="min-w-0 rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-8">
          <h2 className="text-xl font-bold text-[#123f35]">
            برای ما پیام بفرستید
          </h2>

          <p className="mt-2 text-sm leading-7 text-gray-500">
            فرم زیر را تکمیل کنید تا بتوانیم با شما در ارتباط باشیم.
          </p>

          {message && (
            <div
              role="status"
              className="mt-5 rounded-xl bg-[#edf4e9] p-4 text-sm text-[#123f35]"
            >
              {message}
            </div>
          )}

          <form
            action={handleSubmit}
            className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2"
          >
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                نام و نام خانوادگی
              </label>
              <input
                id="name"
                name="name"
                required
                placeholder="نام شما"
                className="w-full rounded-xl border border-[#eae9e3] bg-[#fffefb] px-4 py-3 text-sm outline-none transition focus:border-[#78936e] focus:ring-2 focus:ring-[#edf4e9]"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                ایمیل
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="example@email.com"
                dir="ltr"
                className="w-full rounded-xl border border-[#eae9e3] bg-[#fffefb] px-4 py-3 text-left text-sm outline-none transition focus:border-[#78936e] focus:ring-2 focus:ring-[#edf4e9]"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="subject"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                موضوع پیام
              </label>
              <input
                id="subject"
                name="subject"
                required
                placeholder="موضوع پیام شما"
                className="w-full rounded-xl border border-[#eae9e3] bg-[#fffefb] px-4 py-3 text-sm outline-none transition focus:border-[#78936e] focus:ring-2 focus:ring-[#edf4e9]"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                متن پیام
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                placeholder="پیام خود را بنویسید..."
                className="w-full resize-y rounded-xl border border-[#eae9e3] bg-[#fffefb] px-4 py-3 text-sm leading-7 outline-none transition focus:border-[#78936e] focus:ring-2 focus:ring-[#edf4e9]"
              />
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#123f35] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1b5547] sm:w-auto"
              >
                ارسال پیام
                <Send size={17} />
              </button>
            </div>
          </form>
        </div>

        {/* Contact information */}
        <aside className="flex min-w-0 flex-col gap-5">
          <div className="rounded-2xl bg-[#123f35] p-6 text-white sm:p-7">
            <h2 className="text-xl font-bold">راه‌های ارتباطی</h2>

            <p className="mt-3 text-sm leading-7 text-white/70">
              از طریق راه‌های زیر می‌توانید با مجموعه بیداکو در ارتباط باشید.
            </p>

            <div className="mt-7 space-y-6">
              {contactMethods.map(
                ({ icon: Icon, title, value, description }) => (
                  <div key={title} className="flex items-start gap-4">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                      <Icon size={20} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm font-semibold">{title}</p>
                      <p className="mt-1 break-words text-sm text-white/90">
                        {value}
                      </p>
                      <p className="mt-1 text-xs text-white/55">
                        {description}
                      </p>
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-[#eae9e3] bg-white p-6">
            <div className="flex items-center gap-3">
              <Clock3 size={21} className="text-[#123f35]" />
              <h3 className="font-bold text-[#123f35]">ساعات پاسخ‌گویی</h3>
            </div>

            <p className="mt-4 text-sm leading-8 text-gray-600">
              شنبه تا چهارشنبه: ۹ تا ۱۷
              <br />
              پنجشنبه: ۹ تا ۱۳
              <br />
              جمعه و تعطیلات رسمی: تعطیل
            </p>
          </div>

          <div className="rounded-2xl border border-[#eae9e3] bg-white p-6">
            <h3 className="font-bold text-[#123f35]">ما را دنبال کنید</h3>

            <div className="mt-4 flex gap-3">
              <Link
                href="#"
                aria-label="شبکه اجتماعی"
                className="flex size-11 items-center justify-center rounded-xl bg-[#edf4e9] text-[#123f35] transition hover:bg-[#dce8d6]"
              >
                <Share2 size={20} />
              </Link>

              <Link
                href="/about"
                aria-label="درباره ما"
                className="flex size-11 items-center justify-center rounded-xl bg-[#edf4e9] text-[#123f35] transition hover:bg-[#dce8d6]"
              >
                <ArrowLeft size={20} />
              </Link>
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
