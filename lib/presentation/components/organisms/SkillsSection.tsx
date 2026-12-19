import { getTranslations } from "next-intl/server";
import type { SkillGroup } from "@/lib/domain/models/Profile";

export async function SkillsSection({
  skills,
}: {
  skills: readonly SkillGroup[];
}) {
  const t = await getTranslations("cv");
  return (
    <section className="block" id="skills" aria-labelledby="skills-title">
      <h2 id="skills-title">{t("skills")}</h2>
      <dl className="skills">
        {skills.map(({ category, items }) => (
          <div key={category} id={"skill-" + category}>
            <dt>{t(`categories.${category}`)}</dt>
            <dd>
              <bdi dir="ltr" lang="en">
                {items.join(", ")}
              </bdi>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
