import NorthEastRounded from "@mui/icons-material/NorthEastRounded";
import { getTranslations } from "next-intl/server";
import type { Project } from "@/lib/domain/models/Profile";
import { ProjectStamp } from "../atoms/ProjectStamp";

function ProjectNotes({ project }: { project: Project }) {
  return (
    <>
      {project.description.split(/\n\s*\n/).map((paragraph, index) => (
        <p
          key={paragraph}
          id={
            project.type === "main"
              ? "project-" + project.id + "-note-" + (index + 1)
              : undefined
          }
        >
          {paragraph}
        </p>
      ))}
      {project.technologies?.length ? (
        <p className="stack" dir="ltr" lang="en">
          <bdi>{project.technologies.join(" / ")}</bdi>
        </p>
      ) : null}
    </>
  );
}

export async function ProjectsSection({ projects }: { projects: Project[] }) {
  const t = await getTranslations("cv");
  return (["main", "mini"] as const).map((type) => {
    const group = projects.filter((project) => project.type === type);
    if (!group.length) return null;
    const main = type === "main";
    const id = main ? "projects" : "mini-projects";
    return (
      <section
        key={type}
        id={id}
        className="block"
        aria-labelledby={id + "-title"}
      >
        <h2 id={id + "-title"}>
          {main ? t("mainProjects") : t("miniProjects")}
        </h2>
        <ul className="entries projects">
          {group.map((project, index) => {
            const linkLabel = project.url?.startsWith("https://github.com/")
              ? "GitHub"
              : t("viewProject");
            const context = (project.owner || !project.url) && (
              <span className="project-context">
                {project.owner && (
                  <span className="project-owner" data-owner={project.owner}>
                    {t(`owners.${project.owner}`)}
                  </span>
                )}
                {!project.url && (
                  <span className="project-access">{t("confidential")}</span>
                )}
              </span>
            );
            return (
              <li
                key={project.id}
                id={"project-" + project.id}
                data-project={project.id}
              >
                {main ? (
                  <details open={index === 0}>
                    <summary>
                      <h3>
                        <ProjectStamp id={project.id} />
                        <span className="project-caption">
                          {context}
                          <bdi className="project-title">{project.title}</bdi>
                        </span>
                      </h3>
                    </summary>
                    <ProjectNotes project={project} />
                  </details>
                ) : (
                  <div>
                    {context}
                    <h3 className="project-title">{project.title}</h3>
                    <ProjectNotes project={project} />
                  </div>
                )}
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="external"
                    aria-label={linkLabel + " — " + project.title}
                  >
                    <span>{linkLabel}</span>
                    <NorthEastRounded />
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    );
  });
}
