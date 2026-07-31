import Link from "next/link";

export default function HomePage() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">شریک ساخت نظام‌های خلاق رشد</p>
        <h1 id="hero-title">به حضور دیجیتال کسب‌وکارتان شکل می‌دهیم.</h1>
        <p className="hero-summary">
          وقتی برند، وب‌سایت و محتوا هرکدام راه خودشان را می‌روند، رشد هم پراکنده
          می‌شود. FORMA این اجزا را در یک مسیر روشن، معتبر و قابل‌توسعه کنار هم
          قرار می‌دهد.
        </p>
        <div className="hero-actions">
          <Link className="button button-primary" href="/start">
            شروع گفت‌وگوی ارزیابی
          </Link>
          <Link className="button button-secondary" href="/services">
            دیدن رویکرد ما
          </Link>
        </div>
      </div>
      <div className="modular-poster" aria-hidden="true">
        <span className="module-orbit" />
        <span className="module module-one" />
        <span className="module module-two" />
        <span className="module module-three" />
      </div>
    </section>
  );
}
