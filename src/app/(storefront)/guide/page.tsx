import Link from "next/link";
import {
  Search,
  ShoppingCart,
  MapPin,
  CreditCard,
  PackageCheck,
  Truck,
  HelpCircle,
  ArrowLeft,
  CheckCircle2,
  UserRound,
} from "lucide-react";

const steps = [
  {
    number: "۰۱",
    title: "محصول موردنظرت رو پیدا کن",
    description:
      "از طریق دسته‌بندی‌ها یا جستجوی سایت، محصول موردنظرت رو پیدا کن و مشخصات، قیمت و تصاویر اون رو بررسی کن.",
    icon: Search,
  },
  {
    number: "۰۲",
    title: "محصول رو به سبد خرید اضافه کن",
    description:
      "تعداد موردنیازت رو انتخاب کن و محصول رو به سبد خرید اضافه کن. قبل از ادامه، اقلام انتخاب‌شده رو بررسی کن.",
    icon: ShoppingCart,
  },
  {
    number: "۰۳",
    title: "اطلاعات ارسال رو وارد کن",
    description:
      "نشانی، نام تحویل‌گیرنده و شماره تماس رو وارد یا از بین نشانی‌های ذخیره‌شده انتخاب کن.",
    icon: MapPin,
  },
  {
    number: "۰۴",
    title: "روش پرداخت رو انتخاب کن",
    description:
      "هزینه سفارش و ارسال رو بررسی کن و از بین روش‌های پرداخت فعال، گزینه مناسب رو انتخاب کن.",
    icon: CreditCard,
  },
  {
    number: "۰۵",
    title: "سفارش رو ثبت کن",
    description:
      "پس از بررسی نهایی اطلاعات، سفارش رو تأیید کن و منتظر پردازش و ارسال اون باش.",
    icon: PackageCheck,
  },
  {
    number: "۰۶",
    title: "سفارش رو تحویل بگیر",
    description: "سفارش در بازه زمانی اعلام‌شده به نشانی انتخابی ارسال می‌شه.",
    icon: Truck,
  },
];

const tips = [
  {
    title: "مشخصات محصول رو بررسی کن",
    description:
      "قبل از خرید، توضیحات، ابعاد، گرماژ و سایر مشخصات محصول رو بخون.",
  },
  {
    title: "اطلاعات ارسال رو دقیق وارد کن",
    description:
      "کد پستی، شماره تماس و نشانی دقیق باعث می‌شه سفارش راحت‌تر به دستت برسه.",
  },
  {
    title: "سفارش رو قبل از پرداخت بررسی کن",
    description:
      "تعداد محصولات، قیمت‌ها و هزینه ارسال رو قبل از نهایی کردن سفارش کنترل کن.",
  },
];

export default function GuidePage() {
  return (
    <main className="min-h-screen bg-[#fffefb]">
      {/* Hero */}
      <section className="border-b border-[#eae9e3] bg-[#edf4e9]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-[#123f35]">
              <ShoppingCart size={17} />
              راهنمای مشتریان
            </span>

            <h1 className="mt-5 text-3xl font-black leading-relaxed text-[#123f35] sm:text-4xl">
              خرید از بیداکو چطوریه؟
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-8 text-gray-600 sm:text-base">
              از انتخاب محصول تا تحویل سفارش، همه مراحل خرید رو قدم‌به‌قدم برات
              توضیح دادیم.
            </p>

            <Link
              href="/categories"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#123f35] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#1b5144]"
            >
              مشاهده محصولات
              <ArrowLeft size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-2xl font-black text-[#123f35]">
            مراحل خرید در بیداکو
          </h2>
          <p className="mt-3 text-sm leading-7 text-gray-500">
            فقط چند قدم تا ثبت سفارش و دریافت محصول موردنظرت فاصله داری.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="relative rounded-2xl border border-[#eae9e3] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[#123f35]/5"
              >
                <div className="flex items-start justify-between">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-[#edf4e9] text-[#123f35]">
                    <Icon size={23} />
                  </span>

                  <span className="text-2xl font-black text-[#e7eee3]">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-6 font-bold text-[#123f35]">{step.title}</h3>

                <p className="mt-3 text-sm leading-8 text-gray-500">
                  {step.description}
                </p>

                {index !== steps.length - 1 && (
                  <span className="absolute -bottom-3 right-1/2 z-10 hidden size-6 translate-x-1/2 items-center justify-center rounded-full border border-[#eae9e3] bg-white text-[#78936e] lg:flex">
                    <ArrowLeft size={13} />
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Tips */}
      <section className="border-y border-[#eae9e3] bg-[#f8f9f5]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="mb-8">
            <h2 className="text-xl font-black text-[#123f35]">
              چند نکته برای خرید بهتر
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              با رعایت این نکات، تجربه خرید مطمئن‌تری خواهی داشت.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {tips.map((tip) => (
              <div
                key={tip.title}
                className="flex gap-4 rounded-2xl border border-[#eae9e3] bg-white p-5"
              >
                <CheckCircle2
                  size={22}
                  className="mt-1 shrink-0 text-[#78936e]"
                />

                <div>
                  <h3 className="font-bold text-[#123f35]">{tip.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-gray-500">
                    {tip.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ CTA */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-[#123f35] p-7 text-center sm:flex-row sm:p-10 sm:text-right">
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white">
              <HelpCircle size={27} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-white">
                هنوز سؤالی درباره خرید داری؟
              </h2>
              <p className="mt-2 text-sm leading-7 text-white/70">
                پاسخ سؤالات پرتکرار رو در بخش راهنمای مشتریان پیدا کن.
              </p>
            </div>
          </div>

          <Link
            href="/faq"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#123f35] transition hover:bg-[#edf4e9]"
          >
            سؤالات متداول
            <ArrowLeft size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
