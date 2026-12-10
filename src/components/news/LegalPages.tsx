import { Shield, FileText, Mail, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { useNews } from "@/lib/news/store";
import { Reveal } from "./Primitives";
import { AppConfig } from "@/lib/app-config";

type LegalSection = {
  heading: string;
  body: ReactNode;
};

function LegalDocument({
  icon,
  title,
  intro,
  sections,
}: {
  icon: ReactNode;
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  const { locale } = useNews();
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <Reveal className="account-page" dir={dir}>
      <div className="settings-section">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            padding: "1rem 0 0.25rem",
          }}
        >
          <span
            className="bg-primary"
            style={{
              borderRadius: "50%",
              width: 44,
              height: 44,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            {icon}
          </span>
          <div>
            <h1 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 700 }}>{title}</h1>
            <p style={{ margin: 0, fontSize: "0.82rem", opacity: 0.6 }}>
              {AppConfig.appName} · {AppConfig.publisherName}
            </p>
          </div>
        </div>
      </div>

      <section className="settings-section">
        <div className="settings-group">
          <div className="settings-row" style={{ flexDirection: "column", alignItems: "flex-start" }}>
            <p style={{ margin: 0, lineHeight: 1.6, fontSize: "0.9rem" }}>{intro}</p>
          </div>
        </div>
      </section>

      {sections.map((section) => (
        <section className="settings-section" key={section.heading}>
          <h2>{section.heading}</h2>
          <div className="settings-group">
            <div className="settings-row" style={{ flexDirection: "column", alignItems: "flex-start" }}>
              <p style={{ margin: 0, lineHeight: 1.6, fontSize: "0.9rem" }}>{section.body}</p>
            </div>
          </div>
        </section>
      ))}

      <section className="settings-section">
        <div className="settings-group">
          <div className="settings-row" style={{ gap: "0.75rem", flexWrap: "wrap" }}>
            <Mail size={16} className="text-primary" aria-hidden="true" />
            <a href={`mailto:${AppConfig.contactEmail}`} className="text-primary" style={{ fontSize: "0.9rem" }}>
              {AppConfig.contactEmail}
            </a>
            <Phone size={16} className="text-primary" aria-hidden="true" />
            <a
              href={`tel:${AppConfig.contactPhone.replace(/\s/g, "")}`}
              className="text-primary"
              style={{ fontSize: "0.9rem" }}
            >
              {AppConfig.contactPhone}
            </a>
          </div>
        </div>
      </section>
    </Reveal>
  );
}

/** In-app Privacy Policy screen complying with Google Play disclosure requirements. */
export function PrivacyPage() {
  const { t } = useNews();
  return (
    <LegalDocument
      icon={<Shield size={22} color="white" aria-hidden="true" />}
      title={t("privacyPolicy")}
      intro={t("privacyIntro")}
      sections={[
        { heading: t("privacyDataTitle"), body: t("privacyDataBody") },
        { heading: t("privacyUseTitle"), body: t("privacyUseBody") },
        {
          heading: t("privacyRightsTitle"),
          body: (
            <>
              {t("privacyRightsBody")}{" "}
              <a href={`mailto:${AppConfig.contactEmail}`} className="text-primary">
                {AppConfig.contactEmail}
              </a>
              .
            </>
          ),
        },
      ]}
    />
  );
}

/** In-app Terms of Use screen displaying publisher legal and editorial rules. */
export function TermsPage() {
  const { t } = useNews();
  return (
    <LegalDocument
      icon={<FileText size={22} color="white" aria-hidden="true" />}
      title={t("terms")}
      intro={t("termsIntro")}
      sections={[
        { heading: t("termsContentTitle"), body: t("termsContentBody") },
        { heading: t("termsModerationTitle"), body: t("termsModerationBody") },
        {
          heading: t("termsLawTitle"),
          body: (
            <>
              {t("termsLawBody")}{" "}
              <a href={`mailto:${AppConfig.contactEmail}`} className="text-primary">
                {AppConfig.contactEmail}
              </a>{" "}
              ({AppConfig.contactPhone}).
            </>
          ),
        },
      ]}
    />
  );
}

