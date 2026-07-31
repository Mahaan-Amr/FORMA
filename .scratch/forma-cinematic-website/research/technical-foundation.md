# پشتوانهٔ فنی نمونهٔ سینمایی FORMA

تاریخ بررسی: ۳۱ ژوئیهٔ ۲۰۲۶  
دامنه: نسخه‌های پایدار، سازگاری، معماری یک Canvas ماندگار R3F با اسکرول بومی/GSAP، و الزامات کارایی و آزمون  
منابع: فقط مستندات، رجیستری‌ها و مخازن رسمی

## تصمیم اجرایی

پشتهٔ پیشنهادی برای نمونه:

| جزء | نسخهٔ مبنا | تصمیم |
| --- | --- | --- |
| Node.js | `24.18.x LTS` | خط ۲۴ در وضعیت LTS است و برای تولید توصیه می‌شود؛ حداقل Next یعنی Node 20.9 کافی نیست، چون Node 20 اکنون EOL است. [چرخهٔ رسمی Node](https://nodejs.org/en/about/previous-releases)؛ [انتشار 24.18.0 LTS](https://nodejs.org/en/blog/release/v24.18.0) |
| Next.js | `16.2.12` | App Router، آخرین patch پایدار در زمان بررسی. خط 16.2 پایدار است و React 19 را می‌پذیرد. [Next.js 16.2](https://nextjs.org/blog/next-16-2)؛ [metadata رسمی بسته](https://registry.npmjs.org/next/latest) |
| React / React DOM | `19.2.8` | جفت دقیق و یکسان؛ React 19.2 خط پایدار فعلی است. [نسخه‌های React](https://react.dev/versions)؛ [React metadata](https://registry.npmjs.org/react/latest) |
| TypeScript | `6.0.3` | عمداً ۷ نیست. TypeScript 7.0 پایدار شده، اما API برنامه‌نویسی ندارد؛ خود تیم TypeScript برای ابزارهای وابسته به API مسیر هم‌زیستی با 6.0 را توصیه می‌کند. پشتیبانی Next 16.2 از CLI جدید هنوز مسیر پایدار مستندشده‌ای ندارد. [اعلام TypeScript 7](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/)؛ [انتشارهای رسمی](https://github.com/microsoft/TypeScript/releases) |
| Three.js | `0.185.1` | با peer range فعلی R3F و Drei سازگار است. [metadata رسمی](https://registry.npmjs.org/three/latest) |
| React Three Fiber | `9.7.0` | R3F 9 برای React 19 است؛ peer range نسخهٔ فعلی React `>19 <19.3` و Three `>0.156` است. [راهنمای رسمی سازگاری](https://github.com/pmndrs/react-three-fiber)؛ [metadata رسمی](https://registry.npmjs.org/%40react-three%2Ffiber/latest) |
| Drei | `10.7.7` | peerها: React 19، R3F 9 و Three بالاتر از 0.159؛ با ترکیب بالا سازگار است. [metadata رسمی](https://registry.npmjs.org/%40react-three%2Fdrei/latest) |
| GSAP / `@gsap/react` | `3.15.0` / `2.1.2` | ScrollTrigger با اسکرول بومی و `useGSAP` برای lifecycle/cleanup در React. [راهنمای رسمی React](https://gsap.com/resources/React/)؛ [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)؛ [metadata GSAP](https://registry.npmjs.org/gsap/latest) |
| Tailwind CSS | `4.3.3` | خط ۴ با تنظیمات CSS-first؛ plugin ساخت متناسب با setup خود Next انتخاب شود. [اعلام v4](https://tailwindcss.com/blog/tailwindcss-v4)؛ [آخرین نسخه](https://registry.npmjs.org/tailwindcss/latest) |
| آزمون واحد/کامپوننت | Vitest `4.1.10` + Testing Library React `16.3.2` | برای منطق محتوا، فرم، تعیین tier کیفیت و رفتار reduced-motion؛ Node 24 با engineهای فعلی سازگار است. [Vitest metadata](https://registry.npmjs.org/vitest/latest)؛ [Testing Library metadata](https://registry.npmjs.org/%40testing-library%2Freact/latest) |
| آزمون صحنه | `@react-three/test-renderer` `9.1.1` | برای ساختار scene graph و props؛ نه برای قضاوت پیکسلی خروجی GPU. peerهای آن React 19/R3F 9 است. [metadata رسمی](https://registry.npmjs.org/%40react-three%2Ftest-renderer/latest) |
| E2E و visual regression | Playwright Test `1.62.1` | مرورگرها، viewport/touch، `fa-IR`، reduced motion، اسکرول و screenshot baselines. [metadata رسمی](https://registry.npmjs.org/%40playwright%2Ftest/latest)؛ [visual comparisons](https://playwright.dev/docs/test-snapshots) |

نسخه‌ها باید دقیقاً در lockfile ثبت شوند. ارتقای patch فقط همراه با build، آزمون مرورگر و بازبینی تصویری انجام شود. TypeScript 7 را وقتی بپذیرید که Next stable صریحاً مسیر سازگار خود را مستند کرده باشد؛ جدیدتر بودن به‌تنهایی دلیل مهاجرت نیست.

## معماری تأییدشده

### ۱. یک Canvas ماندگار، DOM سروری و مستقل

- `app/layout.tsx` یک Server Component بماند و فقط یک `SceneShell` کوچکِ Client Component را کنار `children` رندر کند. Next توصیه می‌کند مرزهای `use client` را تا حد ممکن کوچک نگه داریم، چون همهٔ importهای زیر آن وارد bundle مرورگر می‌شوند. [Server و Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- `SceneShell` باید در shared root layout باشد تا هنگام navigation از نو mount نشود؛ shared layouts در انتقال‌های client-side باقی می‌مانند و state مرورگر را حفظ می‌کنند. [Linking and Navigating](https://nextjs.org/docs/app/getting-started/linking-and-navigating)
- خود Canvas و Three/R3F با یک Client Component و `next/dynamic(..., { ssr: false })` بار شود. `ssr: false` فقط داخل Client Component مجاز است. در همان محل یک پوستر/فریم DOM یا تصویری داشته باشیم تا HTML سروری، LCP و fallback به WebGL وابسته نباشند. [Lazy Loading](https://nextjs.org/docs/app/guides/lazy-loading)
- Canvas باید fixed و هم‌اندازهٔ viewport باشد؛ محتوای فارسی، headingها، لینک‌ها، فرم‌ها و ترتیب معنایی همگی DOM واقعی باقی بمانند. اگر صحنه تزئینی است `pointer-events: none`؛ اگر تعاملی است event source مشخص و لایه‌بندی pointer دقیق تعریف شود تا فرم و navigation مسدود نشوند.
- state صحنه با pathname/route contract مشخص شود، نه با فرض unmount شدن هر صفحه. قابلیت `cacheComponents` در Next می‌تواند routeهای قبلی را با React Activity مخفی اما mounted نگه دارد؛ تا وقتی قرارداد ثبت/غیرفعال‌سازی صحنه آزموده نشده، آن را برای این نمونه فعال نکنید. [Preserving UI State](https://nextjs.org/docs/app/guides/preserving-ui-state)

### ۲. اسکرول بومی تنها منبع پیشرفت

- scroll container اصلی همان `window`/document و رفتار مرورگر بماند؛ کتابخانهٔ smooth-scroll یا scroll-jacking اضافه نشود. ScrollTrigger به‌طور پیش‌فرض scroll بومی را می‌خواند، موقعیت‌ها را از قبل محاسبه می‌کند و updateها را با refresh مرورگر هماهنگ می‌کند. [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
- بخش‌های DOM طول و نقاط شروع/پایان روایت را تعریف کنند. یک timeline برچسب‌دار GSAP فقط progress روایت را به transform/material/camera refs اعمال کند؛ در callback اسکرول `setState` React در هر فریم انجام نشود.
- `useGSAP({ scope })` و cleanup خودکار آن الزامی است؛ در React Strict Mode، effectها در توسعه دوبار اجرا می‌شوند و cleanup ناقص ScrollTriggerهای تکراری می‌سازد. [GSAP در React](https://gsap.com/resources/React/)
- حالت پایه `frameloop="demand"` باشد. چون GSAP خارج از React، refهای Three را mutate می‌کند، هر update timeline باید `invalidate()` را فراخوانی کند. R3F صریحاً می‌گوید demand rendering در سکون باتری/GPU را حفظ می‌کند و mutation خارجی بدون invalidate دیده نمی‌شود. [Scaling performance](https://github.com/pmndrs/react-three-fiber/blob/master/docs/advanced/scaling-performance.mdx)
- برای نمونه، ترکیب `frameloop="never"` و clock مشترک GSAP/R3F توصیه نمی‌شود؛ کنترل بیشتری می‌دهد ولی خطای زمان‌بندی، cleanup و تست را بی‌جهت زیاد می‌کند. اگر demand+invalidate نتوانست scrub را بدون stutter نگه دارد، آن گزینه فقط به‌عنوان آزمایش اندازه‌گیری‌شده بررسی شود.

### ۳. سه tier کیفیت و fallback واقعی

یک تصمیم اولیهٔ JS براساس reduced-motion، توانایی WebGL، viewport/DPR و سپس اندازه‌گیری runtime گرفته شود؛ user agent به‌تنهایی معیار tier نباشد.

1. **Full:** desktop مناسب؛ DPR حداکثر 1.5، نور/سایه و post-processing محدود.
2. **Reduced 3D:** موبایل مناسب؛ DPR حدود 1 تا 1.25، هندسه/قطعات کمتر، بدون افکت‌های گران و سایهٔ سنگین.
3. **Fallback:** `prefers-reduced-motion: reduce`، WebGL ناموجود/context failure، یا افت پایدار performance؛ فریم ازپیش‌طراحی‌شده یا حرکت بسیار سبک DOM.

R3F در Canvas، `dpr` بازه‌ای، `frameloop` و `fallback` DOM ارائه می‌کند و توصیه می‌کند خطای context نیز با Error Boundary پوشش داده شود. [Canvas API](https://github.com/pmndrs/react-three-fiber/blob/master/docs/API/canvas.mdx) برای تنظیم تطبیقی runtime نیز `PerformanceMonitor` می‌تواند میانگین FPS را پایش و کیفیت/DPR را کاهش دهد، با حد flip-flop و fallback نهایی. [Scaling performance](https://github.com/pmndrs/react-three-fiber/blob/master/docs/advanced/scaling-performance.mdx)

در reduced-motion، scroll باید همچنان همهٔ محتوا را آشکار کند، اما pan/zoom/چرخش بزرگ و scrub پیوسته حذف شوند؛ preference کاربر برای حذف یا جایگزینی حرکت غیرضروری است. [Media Queries Level 5 در MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion)

## بودجه‌ها و قواعد کارایی

این اعداد «دروازهٔ پروژه» هستند، نه ادعای استاندارد وب؛ پس از نخستین build واقعی دوباره اندازه‌گیری و در صورت نیاز سخت‌تر شوند.

| معیار | دروازهٔ پیشنهادی نمونه |
| --- | --- |
| Core Web Vitals | LCP ≤ 2.5s، INP ≤ 200ms، CLS ≤ 0.1 در صدک ۷۵؛ این‌ها آستانه‌های رسمی good هستند. [تعریف آستانه‌ها](https://web.dev/articles/defining-core-web-vitals-thresholds) |
| LCP | عنوان/متن یا poster سروری؛ Canvas، فونت دیررس و shader compile نباید LCP را نگه دارند. |
| chunk سه‌بعدی | lazy و جدا؛ هدف اولیه ≤ 350KB gzip برای کد 3D/animation. مقدار واقعی با bundle analysis ثبت شود. |
| دارایی اولیهٔ صحنه | ترجیحاً procedural؛ مجموع transfer ویژهٔ Hero ≤ 1.5MB. textureها compressed و حداکثر 2K فقط در صورت ضرورت. |
| هندسه | Full ≤ 150k triangle؛ Reduced ≤ 75k. اشیای تکراری instanced و geometry/material مشترک. |
| draw calls | هدف ≤ 100 در Full و ≤ 60 در Reduced. راهنمای R3F «چند صد یا کمتر» را مطلوب و 1000 را سقف می‌داند؛ این صحنه کوچک‌تر است و باید بودجهٔ سخت‌تری داشته باشد. [Scaling performance](https://github.com/pmndrs/react-three-fiber/blob/master/docs/advanced/scaling-performance.mdx) |
| روانی | Full: میانگین ≥ 50fps هنگام scrub؛ موبایل Reduced: ≥ 30fps با frame pacing قابل‌قبول. افت پایدار باید tier را پایین بیاورد، نه اینکه فقط افکت ادامه یابد. |
| سکون | پس از توقف GSAP/scroll، demand loop باید idle شود؛ Canvas نباید بی‌دلیل 60fps رندر کند. |

هندسه و material را در render loop نسازید؛ منابع تکراری را reuse/instance کنید، shaderها را پیش‌گرم کنید، و object allocation در `useFrame`/`onUpdate` نداشته باشید. R3F همچنین `useLoader` را cache می‌کند؛ disposal یک asset مشترک باید آگاهانه باشد. [Hooks API](https://github.com/pmndrs/react-three-fiber/blob/master/docs/API/hooks.mdx)

## راهبرد آزمون و QA تصویری

### خودکار

- **Vitest + Testing Library:** schema و محتوای فارسی، `dir="rtl"`/`lang="fa-IR"`، تبدیل tierها، parser اعداد/فرم، و رفتار feature flags. WebGL را در jsdom شبیه‌سازی نکنید.
- **R3F test renderer:** تعداد/نام قطعات، transformهای کلیدی و حالت‌های scene contract را بدون GPU بررسی کند؛ snapshot عظیم scene graph ممنوع.
- **Playwright E2E:** Chromium، Firefox و WebKit؛ desktop و touch/mobile؛ native scroll، CTA/form، navigation، بارگذاری/خطا و context fallback؛ پروژهٔ جدا با `reducedMotion: 'reduce'`. Playwright reduced-motion را مستقیماً emulation می‌کند. [Page.emulateMedia](https://playwright.dev/docs/api/class-page#page-emulate-media)
- **Visual regression:** حالت‌های قطعی Hero در progressهای 0، 0.5 و 1، desktop/mobile/reduced-motion. یک test-only scene clock/progress باید animation و randomness را freeze کند. Playwright هشدار می‌دهد تصاویر با OS، مرورگر، سخت‌افزار و تنظیمات تفاوت دارند؛ baseline و اجرا باید در محیط ثابت باشند. [Visual comparisons](https://playwright.dev/docs/test-snapshots)
- **Accessibility structure:** heading/landmark/tab order و CTA با assertionهای صریح و در صورت نیاز ARIA snapshots؛ snapshot جای assertion هدفمند را نمی‌گیرد. [ARIA snapshots](https://playwright.dev/docs/aria-snapshots)

### QA جامع پس از پیاده‌سازی

آزمون تصویری خودکار برای WebGL کافی نیست. پیش از تأیید نمونه، یک دور QA دستیِ ثبت‌شده انجام شود:

- عرض‌های 360، 390، 768، 1024، 1440 و 1920؛ zoomهای 100/200٪؛ متن‌های بلند و کوتاه فارسی؛
- Chrome/Edge/Firefox/Safari desktop و حداقل یک Android میان‌رده و یک iPhone واقعی؛
- progress آغاز/میانه/پایان، scroll سریع، scroll معکوس، resize/orientation و بازگشت از route دیگر؛
- tierهای Full/Reduced/Fallback و حالت reduced-motion؛ WebGL خاموش/context loss؛
- cropping، z-index، کنتراست گرافیت/استخوانی/مسی، خوانایی فونت، focus ring، cursor/touch target، عدم انسداد فرم؛
- ثبت screenshot/video، console errors، network waterfall، frame rate و شمار draw-call/triangle برای هر tier؛
- فقط پس از عبور چهار معیار تأیید (پیام Hero، روایت پراکندگی→انسجام، تجربهٔ عمدی RTL/mobile/reduced-motion، و بودجه‌های فنی) نمونه «تأییدشده» محسوب شود.

## ریسک‌های صریح

1. **TypeScript 7:** اکنون پایدار است ولی API ندارد؛ استفادهٔ مستقیم کنار Next 16.2 ریسک toolchain است. فعلاً TS 6.0.3.
2. **Canvas ماندگار:** context و asset cache را حفظ می‌کند، اما leak و state کهنه نیز ماندگار می‌شوند؛ scene contract، cleanup و disposal باید تست شوند.
3. **دو حلقهٔ animation:** GSAP و R3F اگر مستقل و دائم اجرا شوند مصرف و stutter می‌سازند؛ demand+invalidate یک قرارداد واحد ایجاد می‌کند.
4. **تصاویر WebGL ناپایدار:** screenshot diff میان GPU/OS قابل اتکا نیست؛ حالت‌های freeze‌شده در محیط ثابت + QA واقعی دستگاه لازم است.
5. **Canvas به‌عنوان محتوا:** اگر Hero معنایی داخل WebGL محبوس شود، SSR، SEO، دسترس‌پذیری و fallback شکست می‌خورند؛ WebGL فقط لایهٔ بصری است.

## نتیجهٔ نهایی

این پشته با **Next 16.2 + React 19.2 + R3F 9 + Drei 10 + Three r185 + GSAP 3 + Tailwind 4 روی Node 24 LTS و TypeScript 6.0.3** سازگار و کم‌ریسک است. نمونه باید یک Canvas client-only در shared root layout، DOM فارسیِ server-rendered، اسکرول کاملاً بومی، ScrollTrigger با cleanup، و R3F demand rendering با invalidate داشته باشد. سه tier کیفیت و fallback تصویری از روز اول جزء معماری‌اند، و تأیید نهایی بدون QA تصویری جامع روی مرورگرها و دستگاه‌های واقعی انجام نمی‌شود.
