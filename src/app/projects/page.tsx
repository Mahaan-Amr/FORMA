import { projects } from "@/content/projects";
import { getProjectStatusLabel } from "@/content/schema";

export default function ProjectsPage() {
  return (
    <section className="page-shell">
      <p className="eyebrow">پروژه‌ها</p>
      <h1>از مسئله تا یک حضور منسجم</h1>
      <p>مطالعه‌های موردی واقعی FORMA پس از دریافت محتوای تأییدشده در این بخش قرار می‌گیرند.</p>
      {projects.map((project) => {
        const statusLabel = getProjectStatusLabel(project);

        return (
          <article className="content-card" key={project.slug}>
            {statusLabel ? <span className="draft-note">{statusLabel}</span> : null}
            <h2>{project.title}</h2>
            <p>{project.summary}</p>
          </article>
        );
      })}
    </section>
  );
}
