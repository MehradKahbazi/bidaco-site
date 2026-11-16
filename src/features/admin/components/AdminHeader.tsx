"use client";

import { Bell, Menu, Search } from "lucide-react";

type AdminHeaderProps = {
  onMenuClick: () => void;
};

export default function AdminHeader({ onMenuClick }: AdminHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#eae9e3] bg-white/95 px-4 backdrop-blur sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="باز کردن منو"
          className="rounded-xl p-2 text-[#123f35] transition hover:bg-[#edf4e9] lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-[#123f35]">
            پنل مدیریت بیداکو
          </p>
          <p className="hidden text-xs text-gray-400 sm:block">
            مدیریت فروشگاه و محتوا
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          aria-label="جستجو"
          className="rounded-xl p-2.5 text-gray-500 transition hover:bg-[#edf4e9] hover:text-[#123f35]"
        >
          <Search size={19} />
        </button>

        <button
          type="button"
          aria-label="اعلان‌ها"
          className="relative rounded-xl p-2.5 text-gray-500 transition hover:bg-[#edf4e9] hover:text-[#123f35]"
        >
          <Bell size={19} />
          <span className="absolute right-2 top-2 size-2 rounded-full bg-[#c56b4b]" />
        </button>

        <div className="mr-1 grid size-9 place-items-center rounded-full bg-[#edf4e9] text-sm font-bold text-[#123f35]">
          م
        </div>
      </div>
    </header>
  );
}
