import type { ReactNode } from "react";

import Header from "@/features/navigation/components/Header";
import Footer from "@/features/layout/components/Footer";
import MobileBottomNavigation from "@/features/navigation/components/MobileBottomNavigation";

type StorefrontLayoutProps = {
  children: ReactNode;
};

export default function StorefrontLayout({ children }: StorefrontLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#fffefb]">
      <Header />

      <div className="flex-1">{children}</div>

      <Footer />

      <MobileBottomNavigation />
    </div>
  );
}
