import { getTranslations } from "next-intl/server";
import { resolveLocale } from "@/i18n/locale";
import { getCV } from "@/lib/infrastructure/get-cv";
import { ContactFlight } from "@/lib/presentation/components/molecules/ContactFlight";
import { Header } from "@/lib/presentation/components/organisms/Header";
import { ProfileIntro } from "@/lib/presentation/components/organisms/ProfileIntro";
import { ExperienceSection } from "@/lib/presentation/components/organisms/ExperienceSection";
import { ProjectsSection } from "@/lib/presentation/components/organisms/ProjectsSection";
import { SkillsSection } from "@/lib/presentation/components/organisms/SkillsSection";
import { CodeShowcase } from "@/lib/presentation/components/organisms/CodeShowcase";
import { ContactSection } from "@/lib/presentation/components/organisms/ContactSection";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = resolveLocale((await params).locale);
  const t = await getTranslations("cv");
  const cv = getCV(locale);

  return (
    <div className="cv" id="top">
      <Header name={cv.profile.name} locale={locale} />
      <main>
        <ProfileIntro profile={cv.profile} socials={cv.socials} />
        <ExperienceSection experiences={cv.experiences} locale={locale} />
        <ProjectsSection projects={cv.projects} />
        <SkillsSection skills={cv.skills} />
        <section className="block" id="code" aria-labelledby="code-title">
          <h2 id="code-title">{t("code")}</h2>
          <CodeShowcase
            labels={{
              title: t("code"),
              copy: t("copy"),
              copied: t("copied"),
              failed: t("copyFailed"),
            }}
          />
        </section>
        <section
          className="block"
          id="education"
          aria-labelledby="education-title"
        >
          <h2 id="education-title">{t("education")}</h2>
          <div className="entries">
            {cv.education.map((item) => (
              <article key={item.id}>
                <div className="entry-heading">
                  <h3>{item.degree}</h3>
                  <span>{item.status}</span>
                </div>
                <p className="position">{item.major}</p>
                <p>{item.institution}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <ContactSection contact={cv.contact} socials={cv.socials} />
      <ContactFlight />
    </div>
  );
}
