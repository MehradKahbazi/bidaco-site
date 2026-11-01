import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "بیداکو | فروشگاه کاغذ",
    template: "%s | کاغذفا",
  },
  description: "خرید انواع کاغذ اداری، تحریر، گرافیکی و بسته‌بندی",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className="min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}