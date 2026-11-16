"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  HelpCircle,
  Package,
  CreditCard,
  Truck,
  RefreshCcw,
  UserRound,
  MessageCircle,
  Search,
  ArrowLeft,
} from "lucide-react";

const categories = [
  { id: "all", title: "همه سؤالات", icon: HelpCircle },
  { id: "orders", title: "ثبت سفارش", icon: Package },
  { id: "payment", title: "پرداخت", icon: CreditCard },
  { id: "shipping", title: "ارسال و تحویل", icon: Truck },
  { id: "returns", title: "مرجوعی و بازگشت", icon: RefreshCcw },
  { id: "account", title: "حساب کاربری", icon: UserRound },
];

const questions = [
  {
    id: 1,
    category: "orders",
    question: "چطور می‌توانم از بیداکو خرید کنم؟",
    answer:
      "محصول موردنظر خود را انتخاب کنید و پس از افزودن آن به سبد خرید، وارد مرحله تکمیل سفارش شوید. سپس اطلاعات ارسال را وارد کرده و سفارش خود را ثبت کنید.",
  },
  {
    id: 2,
    category: "orders",
    question: "آیا امکان ویرایش سفارش پس از ثبت وجود دارد؟",
    answer:
      "در حال حاضر برای تغییر سفارش، بهتر است هرچه سریع‌تر از طریق صفحه تماس با ما با پشتیبانی ارتباط بگیرید.",
  },
  {
    id: 3,
    category: "payment",
    question: "چه روش‌هایی برای پرداخت وجود دارد؟",
    answer:
      "روش‌های پرداخت قابل انتخاب در زمان نهایی کردن سفارش نمایش داده می‌شوند.",
  },
  {
    id: 4,
    category: "payment",
    question: "اگر پرداخت ناموفق باشد چه اتفاقی می‌افتد؟",
    answer:
      "در صورت ناموفق بودن پرداخت، ابتدا وضعیت تراکنش بانکی خود را بررسی کنید. اگر مبلغ از حساب شما کسر شده باشد، برای پیگیری با پشتیبانی تماس بگیرید.",
  },
  {
    id: 5,
    category: "shipping",
    question: "سفارش‌ها چقدر زمان می‌برند تا به دستم برسند؟",
    answer:
      "زمان تقریبی تحویل با توجه به شهر مقصد و روش ارسال انتخاب‌شده، هنگام ثبت سفارش نمایش داده خواهد شد.",
  },
  {
    id: 6,
    category: "shipping",
    question: "چطور می‌توانم سفارش خود را پیگیری کنم؟",
    answer:
      "پس از فعال شدن بخش پیگیری سفارش، می‌توانید از قسمت سفارش‌های من در حساب کاربری وضعیت سفارش خود را مشاهده کنید.",
  },
  {
    id: 7,
    category: "returns",
    question: "آیا امکان مرجوع کردن کالا وجود دارد؟",
    answer:
      "شرایط بازگشت کالا با توجه به نوع محصول و وضعیت آن متفاوت است. پیش از ارسال کالا برای مرجوعی، با پشتیبانی هماهنگ کنید.",
  },
  {
    id: 8,
    category: "account",
    question: "چطور اطلاعات حساب کاربری خود را تغییر دهم؟",
    answer:
      "پس از ورود به حساب کاربری، به بخش اطلاعات حساب بروید و اطلاعات موردنظر خود را ویرایش کنید.",
  },
];

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [openQuestion, setOpenQuestion] = useState<number | null>(1);
  const [search, setSearch] = useState("");

  const filteredQuestions = questions.filter((item) => {
    const matchesCategory =
      activeCategory === "all" || item.category === activeCategory;

    const matchesSearch =
      item.question.includes(search.trim()) ||
      item.answer.includes(search.trim());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen w-full overflow-x-clip bg-[#fffefb]">
      {/* Hero */}
      <section className="border-b border-[#eae9e3] bg-[#edf4e9]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto w-full max-w-2xl text-center">
            <span className="inline-flex max-w-full items-center justify-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-medium text-[#123f35] sm:px-4 sm:text-sm">
              <HelpCircle size={17} className="shrink-0" />
              مرکز راهنمای بیداکو
            </span>

            <h1 className="mt-5 break-words text-2xl font-black leading-relaxed text-[#123f35] sm:text-4xl">
              چطور می‌تونیم کمکت کنیم؟
            </h1>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-600 sm:mt-4 sm:text-base">
              پاسخ سؤالات پرتکرار درباره خرید، سفارش، پرداخت و ارسال را اینجا
              پیدا کنید.
            </p>

            <div className="relative mx-auto mt-6 w-full max-w-xl sm:mt-8">
              <Search
                size={20}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="دنبال چه چیزی می‌گردید؟"
                className="h-12 w-full min-w-0 rounded-xl border border-[#e5e9e1] bg-white pr-11 pl-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#78936e] focus:ring-4 focus:ring-[#78936e]/10 sm:h-14 sm:rounded-2xl sm:pr-12 sm:pl-4"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="grid min-w-0 grid-cols-1 gap-7 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-10">
          {/* Categories */}
          <aside className="min-w-0">
            <h2 className="mb-3 text-sm font-bold text-[#123f35] sm:text-base">
              دسته‌بندی سؤالات
            </h2>

            <div className="-mx-4 flex min-w-0 gap-2 overflow-x-auto px-4 pb-3 [scrollbar-width:thin] sm:mx-0 sm:px-0 lg:mx-0 lg:flex-col lg:overflow-visible lg:pb-0">
              {categories.map((category) => {
                const Icon = category.icon;
                const active = activeCategory === category.id;

                return (
                  <button
                    key={category.id}
                    onClick={() => {
                      setActiveCategory(category.id);
                      setOpenQuestion(null);
                    }}
                    className={`flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3 py-2.5 text-xs font-medium transition sm:px-4 sm:text-sm lg:w-full lg:justify-start ${
                      active
                        ? "bg-[#123f35] text-white"
                        : "bg-[#f6f6f1] text-gray-600 hover:bg-[#edf4e9] hover:text-[#123f35]"
                    }`}
                  >
                    <Icon size={17} className="shrink-0" />
                    {category.title}
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Questions */}
          <div className="min-w-0">
            <div className="mb-4 flex min-w-0 items-center justify-between gap-3 sm:mb-5">
              <h2 className="text-base font-bold text-[#123f35] sm:text-lg">
                سؤالات متداول
              </h2>

              <span className="shrink-0 text-xs text-gray-400">
                {filteredQuestions.length} سؤال
              </span>
            </div>

            <div className="space-y-3">
              {filteredQuestions.map((item) => {
                const isOpen = openQuestion === item.id;

                return (
                  <div
                    key={item.id}
                    className={`min-w-0 overflow-hidden rounded-xl border transition sm:rounded-2xl ${
                      isOpen
                        ? "border-[#78936e]/50 bg-[#fbfcf9]"
                        : "border-[#eae9e3] bg-white"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenQuestion(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="flex min-h-14 w-full min-w-0 items-center justify-between gap-3 p-3 text-right sm:gap-4 sm:p-5"
                    >
                      <span className="min-w-0 break-words text-right text-sm font-semibold leading-7 text-[#263b32] sm:text-base">
                        {item.question}
                      </span>

                      <span
                        className={`flex size-8 shrink-0 items-center justify-center rounded-full transition ${
                          isOpen
                            ? "rotate-180 bg-[#123f35] text-white"
                            : "bg-[#edf4e9] text-[#123f35]"
                        }`}
                      >
                        <ChevronDown size={18} />
                      </span>
                    </button>

                    {isOpen && (
                      <div className="border-t border-[#eae9e3] px-3 pb-4 pt-3 sm:px-5 sm:pb-5 sm:pt-4">
                        <p className="break-words text-sm leading-8 text-gray-600">
                          {item.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}

              {filteredQuestions.length === 0 && (
                <div className="flex min-h-[250px] flex-col items-center justify-center rounded-xl border border-dashed border-[#d9dfd4] px-4 py-10 text-center sm:min-h-[300px] sm:rounded-2xl">
                  <Search size={30} className="text-gray-300" />

                  <p className="mt-4 font-semibold text-gray-600">
                    سؤالی پیدا نشد
                  </p>

                  <p className="mt-2 text-sm text-gray-400">
                    عبارت دیگری را جستجو کنید.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setActiveCategory("all");
                    }}
                    className="mt-4 text-sm font-semibold text-[#456b50]"
                  >
                    پاک کردن فیلترها
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Support CTA */}
      <section className="w-full px-4 pb-10 sm:px-6 sm:pb-12 lg:px-8">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-5 rounded-2xl bg-[#123f35] px-4 py-7 text-center sm:gap-6 sm:rounded-3xl sm:px-8 sm:py-9 md:flex-row md:text-right lg:px-10">
          <div className="flex min-w-0 flex-col items-center gap-3 sm:flex-row sm:gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white sm:size-14 sm:rounded-2xl">
              <MessageCircle size={26} />
            </div>

            <div className="min-w-0">
              <h2 className="text-base font-bold leading-7 text-white sm:text-lg">
                هنوز سؤالتون بی‌جواب مونده؟
              </h2>

              <p className="mt-1 text-xs leading-7 text-white/70 sm:mt-2 sm:text-sm">
                تیم پشتیبانی بیداکو آماده پاسخگویی به شماست.
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#123f35] transition hover:bg-[#edf4e9] sm:w-auto"
          >
            ارتباط با ما
            <ArrowLeft size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
