import { describe, expect, it } from "vitest";

import { getProjectStatusLabel, parseProjects, parseServices } from "./schema";

describe("repository-managed content", () => {
  it("rejects a project that could be mistaken for verified client work", () => {
    expect(() =>
      parseProjects([
        {
          slug: "namayesh",
          title: "پروژهٔ نمایشی",
          summary: "نمونه‌ای برای نمایش ساختار مطالعهٔ موردی.",
        },
      ]),
    ).toThrow();
  });

  it("accepts clearly labelled draft projects and complete service modules", () => {
    const projects = parseProjects([
      {
        slug: "namayesh",
        title: "پروژهٔ نمایشی",
        summary: "نمونه‌ای برای نمایش ساختار مطالعهٔ موردی.",
        contentStatus: "demo",
      },
    ]);
    const services = parseServices([
      {
        slug: "digital-growth-system",
        title: "نظام رشد دیجیتال",
        summary: "هم‌راستاکردن برند، محصول و محتوا زیر یک راهبرد واحد.",
      },
    ]);

    expect(projects[0]?.contentStatus).toBe("demo");
    expect(services[0]?.slug).toBe("digital-growth-system");
  });

  it("labels demo work without misrepresenting verified projects", () => {
    const [demo, verified] = parseProjects([
      {
        slug: "demo-work",
        title: "پروژهٔ نمایشی",
        summary: "ساختاری نمایشی که بعداً با محتوای واقعی جایگزین می‌شود.",
        contentStatus: "demo",
      },
      {
        slug: "verified-work",
        title: "پروژهٔ تأییدشده",
        summary: "محتوای واقعی که منبع و اجازهٔ انتشار آن تأیید شده است.",
        contentStatus: "verified",
      },
    ]);

    expect(getProjectStatusLabel(demo!)).toBe("محتوای نمایشی — در انتظار جایگزینی");
    expect(getProjectStatusLabel(verified!)).toBeNull();
  });
});
