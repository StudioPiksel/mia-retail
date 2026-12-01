import type { Metadata } from "next";
import SiteLayout from "@/components/layout/SiteLayout";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import Script from "next/script";
import { getTranslations } from "next-intl/server";
import { localJsonField } from "@/lib/locale-db";

export const metadata: Metadata = {
  title: "Dizajn enterijera | MIA Retail Solutions",
  description: "Dizajn enterijera za retail i HoReCa — od ideje do realizacije. 2 partnerska studija, 21 idejni koncept.",
};

const SUPPLIERS = [
  { src: "/assets/images/partners/ITAB.jpg", name: "ITAB" },
  { src: "/assets/images/partners/HLLogotype100CMYKWhiteBlueBackground.jpg", name: "HL Display" },
  { src: "/assets/images/partners/Rabtrolley.png", name: "Rabtrolley" },
  { src: "/assets/images/partners/GOST.png", name: "Go-St" },
  { src: "/assets/images/partners/WISECOOLING.webp", name: "Wise Cooling" },
  { src: "/assets/images/partners/Plastimark.webp", name: "Plastimark" },
  { src: "/assets/images/partners/d&k-logo(1).png", name: "DK Technology" },
  { src: "/assets/images/partners/IdeamInox_PugliaInox_logo-1(1).png", name: "Ideam Inox" },
  { src: "/assets/images/partners/Promming.png", name: "Promming" },
  { src: "/assets/images/partners/damix_logo(2).jpg", name: "Damix" },
];

export default async function DizajnEnterijeraPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "dizajn" });
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const applyDbOverride = locale === "me";
  const [studios, heroSetting] = await Promise.all([
    prisma.designStudio.findMany({
      orderBy: { order: "asc" },
      include: { projects: { where: { published: true }, orderBy: { order: "asc" } } },
    }),
    prisma.settings.findUnique({ where: { key: "dizajn_hero" } }),
  ]);

  const totalProjects = studios.reduce((sum, s) => sum + s.projects.length, 0);

  const DEFAULT_HERO = {
    eyebrow: t("defaultHeroEyebrow"),
    h1: t("defaultHeroH1"),
    h1Highlight: t("defaultHeroH1Highlight"),
    lead: t("defaultHeroLead"),
    stats: [
      { num: String(studios.length), label: t("defaultHeroStat0Label") },
      { num: String(totalProjects), label: t("defaultHeroStat1Label") },
      { num: t("defaultHeroStat2Num"), label: t("defaultHeroStat2Label") },
    ],
    ctaH3: t("defaultCtaH3"),
    ctaP: t("defaultCtaP"),
    ctaBtn: t("defaultCtaBtn"),
    ctaHref: "/kontakt",
  };
  let heroData = DEFAULT_HERO;
  try {
    if (heroSetting) {
      const dbHero = JSON.parse(heroSetting.value) as Record<string, unknown>;
      // For primary locale use full DB override; for others use locale-keyed fields with fallback to defaults
      if (applyDbOverride) {
        heroData = { ...DEFAULT_HERO, ...dbHero };
      } else {
        heroData = {
          ...DEFAULT_HERO,
          eyebrow: localJsonField(dbHero, "eyebrow", locale) || DEFAULT_HERO.eyebrow,
          h1: localJsonField(dbHero, "h1", locale) || DEFAULT_HERO.h1,
          h1Highlight: localJsonField(dbHero, "h1Highlight", locale) || DEFAULT_HERO.h1Highlight,
          lead: localJsonField(dbHero, "lead", locale) || DEFAULT_HERO.lead,
          ctaH3: localJsonField(dbHero, "ctaH3", locale) || DEFAULT_HERO.ctaH3,
          ctaP: localJsonField(dbHero, "ctaP", locale) || DEFAULT_HERO.ctaP,
          ctaBtn: localJsonField(dbHero, "ctaBtn", locale) || DEFAULT_HERO.ctaBtn,
          ctaHref: (dbHero.ctaHref as string) || DEFAULT_HERO.ctaHref,
        };
      }
    }
  } catch {}

  return (
    <SiteLayout currentPage="/dizajn-enterijera" locale={locale}>
      {/* ── HERO — isti stil kao realizacije (navy + teal glow) ── */}
      <section style={{
        position: "relative",
        background: "linear-gradient(120deg, #0B1D33 0%, #0d2237 100%)",
        color: "#fff",
        padding: "120px 0 72px",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", right: -80, top: -80,
          width: 380, height: 380, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(15,118,110,0.35), transparent 70%)",
          pointerEvents: "none",
        }} />

        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ maxWidth: 860 }}>
            <nav className="breadcrumb" style={{ marginBottom: 20 }}>
              <Link href={`/${locale}/`} style={{ color: "rgba(255,255,255,0.6)", textDecoration: "none" }}>{tCommon("pocetna")}</Link>
              <span style={{ color: "rgba(255,255,255,0.45)", margin: "0 8px" }}>/</span>
              <span style={{ color: "rgba(255,255,255,0.45)" }}>{t("breadcrumb")}</span>
            </nav>

            <h1 style={{ fontSize: "3rem", fontWeight: 900, color: "#fff", lineHeight: 1.1, margin: "0 0 20px" }}>
              {heroData.h1} <span style={{ color: "#0F766E" }}>{heroData.h1Highlight}</span>
            </h1>

            <p style={{ fontSize: "1.075rem", color: "rgba(255,255,255,0.82)", lineHeight: 1.7, maxWidth: 700, margin: 0 }}>
              {heroData.lead}
            </p>

            <div style={{ display: "flex", gap: 40, marginTop: 36, paddingTop: 28, borderTop: "1px solid rgba(255,255,255,0.12)", flexWrap: "wrap" }}>
              {heroData.stats.map(s => (
                <div key={s.label} style={{ display: "flex", flexDirection: "column" }}>
                  <span style={{ fontSize: "2.4rem", fontWeight: 800, color: "#0F766E", lineHeight: 1 }}>{s.num}</span>
                  <span style={{ fontSize: "0.75rem", fontWeight: 600, color: "rgba(255,255,255,0.6)", textTransform: "uppercase", letterSpacing: "0.08em", marginTop: 6 }}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── DESIGN CONTENT ── */}
      <section className="design-section" id="dizajn" style={{ paddingTop: 80 }}>
        <div className="container">
          {/* Intro */}
          <div className="design-intro">
            <span className="section-eyebrow">{t("approachEyebrow")}</span>
            <h2>{t("approachH2")} <span className="highlight">{t("approachH2Highlight")}</span></h2>
            <p className="lead">{t("approachLead")}</p>
            <div className="design-services">
              {[
                t("service0"),
                t("service1"),
                t("service2"),
                t("service3"),
              ].map(s => (
                <div key={s} className="service-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Studio blocks — dinamički iz DB */}
          {studios.map(studio => (
            <div key={studio.id} className="studio-block">
              <div className="studio-head">
                <div className="studio-head-left">
                  <span className="studio-badge">{studio.badge}</span>
                  <div>
                    <h3>{studio.name}</h3>
                    <span className="studio-tag">{studio.tag}</span>
                  </div>
                </div>
                <span className="studio-count">{studio.projects.length} {t("studioCountProjects")}</span>
              </div>

              <div className="studio-grid">
                {studio.projects.map(p => (
                  <div key={p.id} className="studio-item" data-caption={p.caption}>
                    <img src={p.image} alt={p.caption} loading="lazy" decoding="async" />
                    <span className="studio-item-zoom">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="11" cy="11" r="7" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      </svg>
                    </span>
                    <div className="studio-item-overlay"><span>{p.overlayLabel}</span></div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SUPPLIERS ── */}
      <section className="suppliers" id="suppliers">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">{t("suppliersEyebrow")}</span>
            <h2>{t("suppliersH2")} <span className="highlight">{t("suppliersH2Highlight")}</span></h2>
            <p className="section-desc">{t("suppliersDesc")}</p>
          </div>
          <div className="suppliers-grid">
            {SUPPLIERS.map(s => (
              <div key={s.name} className="supplier-card">
                <img src={s.src} alt={s.name} loading="lazy" decoding="async" />
                <span>{s.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLOSING CTA ── */}
      <section className="cta-section">
        <div className="container">
          <div className="design-cta">
            <h3>{heroData.ctaH3}</h3>
            <p>{heroData.ctaP}</p>
            <Link href={heroData.ctaHref} className="btn-primary">
              {heroData.ctaBtn}{" "}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <Script src="/design.js" strategy="afterInteractive" />
    </SiteLayout>
  );
}
