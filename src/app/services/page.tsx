import { services } from "@/content/services";

export default function ServicesPage() {
  return (
    <section className="page-shell">
      <p className="eyebrow">خدمات</p>
      <h1>ماژول‌های لازم، زیر یک راهبرد واحد</h1>
      <p>هر همکاری با تشخیص مسئله آغاز می‌شود؛ سپس فقط ماژول‌هایی انتخاب می‌شوند که به نظام رشد مصوب خدمت می‌کنند.</p>
      <div className="content-grid">
        {services.map((service) => (
          <article className="content-card" key={service.slug}>
            <h2>{service.title}</h2>
            <p>{service.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
