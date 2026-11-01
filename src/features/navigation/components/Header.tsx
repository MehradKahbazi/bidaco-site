"use client";

import { useState } from "react";
import Brand from "@/features/layout/components/Brand";
import DesktopNavigation from "./DesktopNavigation";
import HeaderActions from "./HeaderActions";
import MobileMenu from "./MobileMenu";
import CartModal from "@/features/cart/components/CartModal";

type HeaderState = {
  isMobileMenuOpen: boolean;
  isCartOpen: boolean;
};

export default function Header() {
  const [state, setState] = useState<HeaderState>({
    isMobileMenuOpen: false,
    isCartOpen: false,
  });

  return (
    <header className="sticky top-0 z-50 h-14 border-b border-[#eae9e3] bg-[#fffefb]">
      <div className="mx-auto flex h-full max-w-[1170px] items-center justify-between gap-4 px-4 sm:px-6">
        <Brand />
        <DesktopNavigation />

        <HeaderActions
          isMobileMenuOpen={state.isMobileMenuOpen}
          setIsMobileMenuOpen={(isOpen) =>
            setState((prev) => ({
              ...prev,
              isMobileMenuOpen: isOpen,
            }))
          }
          onCartClick={() =>
            setState((prev) => ({
              ...prev,
              isCartOpen: true,
            }))
          }
        />
      </div>

      <MobileMenu
        isOpen={state.isMobileMenuOpen}
        onClose={() =>
          setState((prev) => ({
            ...prev,
            isMobileMenuOpen: false,
          }))
        }
      />

      <CartModal
        isOpen={state.isCartOpen}
        onClose={() =>
          setState((prev) => ({
            ...prev,
            isCartOpen: false,
          }))
        }
      />
    </header>
  );
}
