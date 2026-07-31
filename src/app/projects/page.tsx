import { projects } from "@/content/projects";

export default function ProjectsPage() {
  return (
    <section className="page-shell">
      <p className="eyebrow">پروژه‌ها</p>
      <h1>از مسئله تا یک حضور منسجم</h1>
      <p>مطالعه‌های موردی واقعی FORMA پس از دریافت محتوای تأییدشده در این بخش قرار می‌گیرند.</p>
      {projects.map((project) => (
        <article className="content-card" key={project.slug}>
          <span className="draft-note">محتوای نمایشی — در انتظار جایگزینی</span>
          <h2>{project.title}</h2>
          <p>{project.summary}</p>
        </article>
      ))}
    </section>
  );
}
