import { expect, test } from "@playwright/test";

test("a Persian visitor can understand FORMA and reach every launch route", async ({
  page,
}) => {
  await page.goto("/");

  await expect(page.locator("html")).toHaveAttribute("lang", "fa-IR");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "به حضور دیجیتال کسب‌وکارتان شکل می‌دهیم.",
    }),
  ).toBeVisible();
  await expect(
    page.getByText(
      "وقتی برند، وب‌سایت و محتوا هرکدام راه خودشان را می‌روند، رشد هم پراکنده می‌شود. FORMA این اجزا را در یک مسیر روشن، معتبر و قابل‌توسعه کنار هم قرار می‌دهد.",
    ),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "شروع گفت‌وگوی ارزیابی" }),
  ).toHaveAttribute("href", "/start");

  const launchRoutes = [
    ["خانه", "/", "به حضور دیجیتال کسب‌وکارتان شکل می‌دهیم."],
    ["پروژه‌ها", "/projects", "از مسئله تا یک حضور منسجم"],
    ["خدمات", "/services", "ماژول‌های لازم، زیر یک راهبرد واحد"],
    ["دربارهٔ FORMA", "/about", "هسته‌ای راهبردی، تیمی متناسب با مسئله"],
    ["شروع همکاری", "/start", "اول ببینیم برای هم مناسب هستیم."],
  ] as const;

  for (const [name, href, heading] of launchRoutes) {
    await expect(page.getByRole("navigation").getByRole("link", { name })).toHaveAttribute(
      "href",
      href,
    );
    await page.goto(href);
    await expect(page).toHaveURL(new RegExp(`${href === "/" ? "/$" : `${href}$`}`));
    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
  }
});
