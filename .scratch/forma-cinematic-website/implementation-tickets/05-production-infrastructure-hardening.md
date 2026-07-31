## Parent

#1

## What to build

زیرساخت production قابل‌مهاجرت، تحلیل کمینه‌داده و سخت‌سازی محصول؛ گزینه‌های shortlist با PoC واقعی آزموده و میزبان فقط پس از اثبات دسترسی ایران، بکاپ، restore، اعلان و خروج داده انتخاب می‌شود.

## Acceptance criteria

- [ ] build در container استاندارد و بدون وابستگی runtime به asset/CDN راه‌دور deploy می‌شود.
- [ ] Liara و مسیر جایگزین منتخب با تست حساب، پرداخت، شبکه و عملکرد مقایسه می‌شوند.
- [ ] PostgreSQL migration، بکاپ مستقل و restore روی مقصد دیگر عملاً آزموده می‌شوند.
- [ ] SMTP و Telegram outbound با failure injection و outbox آزموده می‌شوند.
- [ ] تحلیل self-hosted فقط pageview، CTA، lead و Web Vitals را بدون دادهٔ حساس ثبت می‌کند.
- [ ] security headers، secret rotation، retention، privacy و runbook مهاجرت مستند و آزموده می‌شوند.
- [ ] مسیرهای عمومی از شبکه‌ها و دستگاه‌های هدف داخل ایران بررسی می‌شوند.

## Blocked by

#4 — تجربهٔ کامل صفحات عمومی و SEO فارسی.  
#5 — درخواست همکاری، ذخیرهٔ پایدار و اعلان‌ها.
