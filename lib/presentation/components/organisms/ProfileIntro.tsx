import Image from "next/image";
import Button from "@mui/material/Button";
import ArrowDownwardRounded from "@mui/icons-material/ArrowDownwardRounded";
import ExpandMoreRounded from "@mui/icons-material/ExpandMoreRounded";
import GitHub from "@mui/icons-material/GitHub";
import LinkedIn from "@mui/icons-material/LinkedIn";
import { getTranslations } from "next-intl/server";
import type { Profile, Social } from "@/lib/domain/models/Profile";
import { getCV } from "@/lib/infrastructure/get-cv";
import { Postmark } from "../atoms/Postmark";
import { Signature } from "../atoms/Signature";
import { PortraitStamp } from "../molecules/PortraitStamp";

// Coordinates follow the outer contour of the existing 768 × 1024 portrait.
// Only the front of the stamp crops it. Both faces share the same image request.
function Engraving() {
  return (
    <svg
      className="engraving"
      viewBox="0 0 200 248"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <clipPath id="portrait-crop" clipPathUnits="objectBoundingBox">
          <path
            transform="scale(0.00130208333 0.0009765625)"
            d="M328 541 Q331 531 340 514 L355 482 Q367 455 377 450 C390 441 412 438 428 431 L424 417 420 408 Q414 407 412 394 Q409 383 414 382 L412 367 411 356 412 348 415 339 420 333 426 328 433 323 441 321 437 319 446 319 443 315 452 317 457 316 462 324 Q475 324 483 338 L486 349 486 363 482 381 Q488 379 485 393 L486 400 483 401 Q480 414 476 421 L476 427 C489 436 511 446 524 459 Q541 475 553 510 L580 593 533 607 518 734 366 734 364 570 Q324 566 328 541Z"
          />
        </clipPath>
        <pattern
          id="engraved-lines"
          width="72"
          height="4"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-24)"
        >
          <path
            d="M0 2C18 -10 54 14 72 2"
            fill="none"
            stroke="currentColor"
            strokeWidth=".82"
          />
        </pattern>
      </defs>
      <rect x="4" y="4" width="192" height="240" fill="url(#engraved-lines)" />
      <g fill="none" stroke="currentColor" opacity=".8">
        {Array.from({ length: 17 }, (_, index) => (
          <ellipse
            key={index}
            cx="100"
            cy="112"
            rx={50 + index * 3}
            ry={92 + index * 1.35}
            transform={`rotate(${(index - 8) * 4} 100 112)`}
            strokeWidth=".6"
          />
        ))}
      </g>
    </svg>
  );
}

export async function ProfileIntro({
  profile,
  socials,
}: {
  profile: Profile;
  socials: Social[];
}) {
  const t = await getTranslations("cv");
  const [intro, ...rest] = profile.about.split(/\n\s*\n/);
  const [first, ...last] = profile.name.split(" ");
  const professionalLinks = socials.filter(
    ({ icon }) => icon === "github" || icon === "linkedin",
  );
  const { name, title } = getCV("en").profile;
  const photo = {
    src: profile.image,
    width: 768,
    height: 1024,
    sizes: "768px",
  };

  return (
    <section className="intro" id="about" aria-label={t("about")} tabIndex={-1}>
      <div className="cover">
        <h1>
          <span>{first}</span> <span>{last.join(" ")}</span>
        </h1>
        <PortraitStamp label={t("showPhoto")} reverseLabel={t("showStamp")}>
          <div className="stamp-paper">
            <div className="stamp-front perforated">
              <div className="print">
                <Engraving />
                <Image {...photo} alt={profile.name} preload />
                <span className="stamp-signature">
                  <Signature />
                </span>
              </div>
            </div>
            <div className="stamp-back perforated" aria-hidden="true">
              <Image {...photo} alt="" />
            </div>
          </div>
          <Postmark name={name} role={title} />
        </PortraitStamp>
      </div>
      <div className="letter">
        <p className="role">{profile.title}</p>
        <div className="bio">
          <p>{intro}</p>
          {rest.length > 0 && (
            <details>
              <summary>
                <span className="more">{t("more")}</span>
                <span className="less">{t("less")}</span>
                <ExpandMoreRounded />
              </summary>
              {rest.map((paragraph, index) => (
                <p key={paragraph} id={"intro-" + (index + 1)}>
                  {paragraph}
                </p>
              ))}
            </details>
          )}
        </div>
        <div className="reach">
          <Button
            href="#contact"
            variant="contained"
            className="contact-button"
            endIcon={<ArrowDownwardRounded />}
          >
            {t("contact")}
          </Button>
          <div className="actions">
            {professionalLinks.map((s) => (
              <a
                key={s.id}
                className="social-link"
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {s.icon === "github" ? <GitHub /> : <LinkedIn />}
                <span>{s.platform}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
