"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Menu, Search, ShoppingCart, UserRound, X } from "lucide-react";
import Link from "next/link";

const buttonClass =
  "grid size-8 place-items-center rounded-full bg-[#f5f4ef] hover:cursor-pointer hover:bg-[#efede6] active:bg-[#e8e6dd] sm:size-9";

interface HeaderActionsProps {
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (isOpen: boolean) => void;
  onCartClick: () => void;
}

export default function HeaderActions({
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  onCartClick,
}: HeaderActionsProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const value = query.trim();

    if (!value) return;

    setIsSearchOpen(false);
    setQuery("");
    router.push(`/search?q=${encodeURIComponent(value)}`);
  };

  return (
    <>
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          aria-label="سبد خرید"
          className={`hidden sm:grid ${buttonClass}`}
          onClick={onCartClick}
        >
          <ShoppingCart size={18} />
        </button>

        <Link href="/account" aria-label="حساب کاربری" className={buttonClass}>
          <UserRound size={18} />
        </Link>

        <button
          type="button"
          aria-label={isSearchOpen ? "بستن جستجو" : "جست‌وجو"}
          aria-expanded={isSearchOpen}
          className={buttonClass}
          onClick={() => setIsSearchOpen((prev) => !prev)}
        >
          {isSearchOpen ? <X size={18} /> : <Search size={18} />}
        </button>

        <button
          type="button"
          aria-label="باز کردن منو"
          className={`lg:hidden ${buttonClass}`}
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu size={19} />
        </button>
      </div>

      <div
        className={`absolute left-0 right-0 top-full z-50 overflow-hidden
    transition-[max-height,opacity,transform] duration-300 ease-in-out
    ${
      isSearchOpen
        ? "max-h-24 translate-y-0 opacity-100"
        : "pointer-events-none max-h-0 -translate-y-2 opacity-0"
    }`}
      >
        <div className="border-b border-[#eae9e3] bg-[#fffefb] p-4 shadow-lg">
          <form
            onSubmit={handleSearch}
            className="mx-auto flex max-w-[1170px] items-center gap-2"
          >
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#78936e]"
              />

              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="نام محصول موردنظرت رو جستجو کن..."
                className="h-11 w-full rounded-xl border border-[#eae9e3] bg-white pr-10 pl-3 text-sm text-[#123f35] outline-none focus:border-[#78936e]"
              />
            </div>

            <button
              type="submit"
              disabled={!query.trim()}
              className="h-11 rounded-xl bg-[#123f35] px-5 text-sm font-bold text-white transition hover:bg-[#1b5b45] disabled:cursor-not-allowed disabled:opacity-50"
            >
              جستجو
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
