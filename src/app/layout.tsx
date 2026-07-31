import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import type { ReactNode } from "react";

import "./globals.css";

const vazirmatn = localFont({
  src: "../../public/fonts/Vazirmatn.woff2",
  variable: "--font-vazirmatn",
  display: "swap",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: {
    default: "FORMA | شریک ساخت نظام‌های خلاق رشد",
    template: "%s | FORMA",
  },
  description:
    "FORMA به کسب‌وکارهای درحال‌رشد کمک می‌کند برند، وب‌سایت و محتوای پراکنده را به یک نظام منسجم و آمادهٔ رشد تبدیل کنند.",
};

const navigation = [
  { href: "/", label: "خانه" },
  { href: "/projects", label: "پروژه‌ها" },
  { href: "/services", label: "خدمات" },
  { href: "/about", label: "دربارهٔ FORMA" },
  { href: "/start", label: "شروع همکاری" },
] as const;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="fa-IR" dir="rtl" className={vazirmatn.variable}>
      <body>
        <a className="skip-link" href="#main-content">
          رفتن به محتوای اصلی
        </a>
        <header className="site-header">
          <Link className="brand" href="/" aria-label="FORMA — صفحهٔ اصلی">
            <span className="brand-mark" aria-hidden="true">
              F
            </span>
            <span>FORMA</span>
          </Link>
          <nav aria-label="ناوبری اصلی">
            {navigation.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </header>
        <main id="main-content">{children}</main>
      </body>
    </html>
  );
}
