import { Signature } from "../atoms/Signature";
import { getTranslations } from "next-intl/server";
import NorthEastRounded from "@mui/icons-material/NorthEastRounded";
import ArrowUpwardRounded from "@mui/icons-material/ArrowUpwardRounded";
import type { Contact, Social } from "@/lib/domain/models/Profile";

export async function ContactSection({
  contact,
  socials,
}: {
  contact: Contact;
  socials: Social[];
}) {
  const t = await getTranslations("cv");
  return (
    <footer id="contact">
      <div className="block correspondence">
        <h2>{t("contact")}</h2>
        <div className="contact-links">
          <address>
            <a href={"https://t.me/" + contact.telegram}>
              {t("telegram")} <bdi dir="ltr">@{contact.telegram}</bdi>
            </a>
            <a href={"tel:" + contact.phone}>
              {t("phone")} <bdi dir="ltr">{contact.phone}</bdi>
            </a>
          </address>
          <ul aria-label={t("social")}>
            {socials.map((s) => (
              <li key={s.id}>
                <a
                  className="external"
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.platform} <NorthEastRounded />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="sign-off">
        <Signature />
        <a className="back" href="#top">
          {t("back")}
          <ArrowUpwardRounded />
        </a>
      </div>
    </footer>
  );
}
