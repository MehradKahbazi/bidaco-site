"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    // Log the error for debugging
    console.error(error);
  }, [error]);

  return (
    <main
      dir="rtl"
      className="flex min-h-[65vh] items-center justify-center px-4 py-16"
    >
      <div className="w-full max-w-lg text-center">
        <div className="mx-auto mb-6 flex size-24 items-center justify-center rounded-full bg-[#fff1e8]">
          <AlertTriangle
            size={38}
            strokeWidth={1.5}
            className="text-[#d97745]"
          />
        </div>

        <p className="text-sm font-bold tracking-widest text-[#d97745]">
          SOMETHING WENT WRONG
        </p>

        <h1 className="mt-3 text-2xl font-extrabold text-[#123f35] sm:text-3xl">
          مشکلی پیش اومده!
        </h1>

        <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-[#858d87]">
          متأسفانه هنگام نمایش این صفحه خطایی رخ داده. می‌تونی دوباره تلاش کنی
          یا به صفحه اصلی برگردی.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#123f35] px-5 text-sm font-bold text-white transition hover:bg-[#1b5b45]"
          >
            <RefreshCw size={17} />
            تلاش مجدد
          </button>

          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#eae9e3] bg-white px-5 text-sm font-bold text-[#123f35] transition hover:bg-[#f5f7f2]"
          >
            <Home size={17} />
            صفحه اصلی
          </Link>
        </div>
      </div>
    </main>
  );
}
