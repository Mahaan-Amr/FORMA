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
    page.getByRole("link", { name: "شروع گفت‌وگوی ارزیابی" }),
  ).toHaveAttribute("href", "/start");

  const launchRoutes = [
    ["خانه", "/"],
    ["پروژه‌ها", "/projects"],
    ["خدمات", "/services"],
    ["دربارهٔ FORMA", "/about"],
    ["شروع همکاری", "/start"],
  ] as const;

  for (const [name, href] of launchRoutes) {
    await expect(page.getByRole("navigation").getByRole("link", { name })).toHaveAttribute(
      "href",
      href,
    );
  }
});
