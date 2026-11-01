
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
    <main className="min-h-screen bg-[#fffefb]">
      {/* Hero */}
      <section className="border-b border-[#eae9e3] bg-[#edf4e9]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-[#123f35]">
              <HelpCircle size={17} />
              مرکز راهنمای بیداکو
            </span>

            <h1 className="mt-5 text-3xl font-black text-[#123f35] sm:text-4xl">
              چطور می‌تونیم کمکت کنیم؟
            </h1>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              پاسخ سؤالات پرتکرار درباره خرید، سفارش، پرداخت و ارسال را اینجا
              پیدا کنید.
            </p>

            <div className="relative mx-auto mt-8 max-w-xl">
              <Search
                size={20}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="دنبال چه چیزی می‌گردید؟"
                className="h-14 w-full rounded-2xl border border-[#e5e9e1] bg-white pr-12 pl-4 text-sm outline-none transition focus:border-[#78936e] focus:ring-4 focus:ring-[#78936e]/10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[250px_minmax(0,1fr)]">
          {/* Categories */}
          <aside>
            <h2 className="mb-4 text-base font-bold text-[#123f35]">
              دسته‌بندی سؤالات
            </h2>

            <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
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
                    className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition lg:w-full ${
                      active
                        ? "bg-[#123f35] text-white"
                        : "bg-[#f6f6f1] text-gray-600 hover:bg-[#edf4e9] hover:text-[#123f35]"
                    }`}
                  >
                    <Icon size={18} />
                    {category.title}
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Questions */}
          <div>
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#123f35]">
                سؤالات متداول
              </h2>
              <span className="text-xs text-gray-400">
                {filteredQuestions.length} سؤال
              </span>
            </div>

            <div className="space-y-3">
              {filteredQuestions.map((item) => {
                const isOpen = openQuestion === item.id;

                return (
                  <div
                    key={item.id}
                    className={`overflow-hidden rounded-2xl border transition ${
                      isOpen
                        ? "border-[#78936e]/50 bg-[#fbfcf9]"
                        : "border-[#eae9e3] bg-white"
                    }`}
                  >
                    <button
                      onClick={() =>
                        setOpenQuestion(isOpen ? null : item.id)
                      }
                      className="flex w-full items-center justify-between gap-4 p-5 text-right"
                    >
                      <span className="text-sm font-semibold leading-7 text-[#263b32] sm:text-base">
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
                      <div className="border-t border-[#eae9e3] px-5 pb-5 pt-4">
                        <p className="text-sm leading-8 text-gray-600">
                          {item.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}

              {filteredQuestions.length === 0 && (
                <div className="rounded-2xl border border-dashed border-[#d9dfd4] py-16 text-center">
                  <Search
                    size={30}
                    className="mx-auto text-gray-300"
                  />
                  <p className="mt-4 font-semibold text-gray-600">
                    سؤالی پیدا نشد
                  </p>
                  <p className="mt-2 text-sm text-gray-400">
                    عبارت دیگری را جستجو کنید.
                  </p>
                  <button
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
      <section className="px-4 pb-12 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-3xl bg-[#123f35] px-6 py-9 text-center sm:flex-row sm:px-10 sm:text-right">
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white">
              <MessageCircle size={27} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">
                هنوز سؤالتون بی‌جواب مونده؟
              </h2>
              <p className="mt-2 text-sm leading-7 text-white/70">
                تیم پشتیبانی بیداکو آماده پاسخگویی به شماست.
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#123f35] transition hover:bg-[#edf4e9]"
          >
            ارتباط با ما
            <ArrowLeft size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
