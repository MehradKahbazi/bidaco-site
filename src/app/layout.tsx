import type { Metadata } from "next";

import "./globals.css";
import Providers from "./providers";
import GoogleProvider from "./google-provider";

/**
 * Global metadata defaults for the Bidaco storefront.
 */
export const metadata: Metadata = {
  title: {
    default: "بیداکو | فروشگاه کاغذ",
    template: "%s | بیداکو",
  },
  description: "خرید انواع کاغذ اداری، تحریر، گرافیکی و بسته‌بندی",
};

/**
 * Renders the root application layout.
 *
 * @param props - Application child content.
 * @returns Root HTML document.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className="min-h-screen font-sans antialiased">
        <Providers>
          <GoogleProvider>{children}</GoogleProvider>
        </Providers>
      </body>
    </html>
  );
}
