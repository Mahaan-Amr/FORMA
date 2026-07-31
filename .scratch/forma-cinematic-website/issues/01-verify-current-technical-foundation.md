# تأیید پشتهٔ فنی و محدودیت‌های نمونهٔ سینمایی

Type: research
Status: resolved
Blocked by:

## Question

براساس مستندات رسمی و نسخه‌های پایدار فعلی، کدام ترکیب Next.js، React، TypeScript، React Three Fiber، Drei، GSAP، Tailwind و ابزارهای آزمون برای نمونهٔ کدمحور سازگار است و چه محدودیت‌های معماری/عملکردی باید از ابتدا ثبت شوند؟

## Comments

## Answer

پشتهٔ مبنا و قرارداد معماری در [گزارش پشتوانهٔ فنی](../research/technical-foundation.md) تأیید شد: Next.js 16.2.12، React 19.2.8، TypeScript 6.0.3 به‌صورت محافظه‌کارانه، Three.js 0.185.1، R3F 9.7.0، Drei 10.7.7، GSAP 3.15.0 و Tailwind 4.3.3 روی Node 24 LTS. نمونه از یک Canvas ماندگار و lazy، DOM فارسی سروری، اسکرول بومی، ScrollTrigger با cleanup، رندر demand-based، سه سطح کیفیت و fallback طراحی‌شده استفاده می‌کند. بودجه‌های اولیه و ماتریس QA نیز در گزارش ثبت شده‌اند و پس از نخستین build با اندازه‌گیری واقعی بازبینی می‌شوند.
