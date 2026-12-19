import { getTranslations } from "next-intl/server";
import { CurrentTenure } from "../atoms/CurrentTenure";
import type { Locale } from "@/i18n/routing";
import { formatTenure, monthsSince } from "@/lib/domain/tenure";
import type { Experience } from "@/lib/domain/models/Profile";

export async function ExperienceSection({
  experiences,
  locale,
}: {
  locale: Locale;
  experiences: Experience[];
}) {
  const t = await getTranslations("cv");
  return (
    <section
      className="block"
      id="experience"
      aria-labelledby="experience-title"
    >
      <h2 id="experience-title">{t("experience")}</h2>
      <ol className="entries experience">
        {experiences.map((job) => (
          <li key={job.id} id={"job-" + job.id}>
            <div className="entry-heading">
              <h3>{job.company}</h3>
              <span className="tenure">
                {job.current ? (
                  <CurrentTenure
                    start={job.startMonth}
                    initialMonths={monthsSince(job.startMonth, new Date())}
                    locale={locale}
                  />
                ) : (
                  formatTenure(job.durationMonths, locale)
                )}
              </span>
            </div>
            <p className="position">
              <bdi>{job.position}</bdi>
              {job.current && <span className="current">{t("current")}</span>}
            </p>
            {job.description && <p>{job.description}</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}
