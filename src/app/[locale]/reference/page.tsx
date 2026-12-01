import type { Metadata } from "next";
import SiteLayout from "@/components/layout/SiteLayout";
import Link from "next/link";
import Script from "next/script";
import { getTranslations } from "next-intl/server";

export const metadata: Metadata = {
  title: "Reference | MIA Retail Solutions",
  description: "Naša rješenja u vodećim svjetskim trgovinama. 37+ realizacija u 15+ zemalja.",
};

const BRANDS = [
  { img: "WinCo_Foods_US.jpg", name: "WinCo Foods", country: "SAD", countryEn: "USA", cats: "supermarketi police" },
  { img: "Carrefour_France.jpg", name: "Carrefour", country: "Francuska", countryEn: "France", cats: "supermarketi police" },
  { img: "Conad_Italy.jpg", name: "Conad", country: "Italija", countryEn: "Italy", cats: "supermarketi police" },
  { img: "EDEKA_Germany.jpg", name: "EDEKA", country: "Njemačka", countryEn: "Germany", cats: "supermarketi police" },
  { img: "Globus_Pilsen.jpg", name: "Globus", country: "Češka", countryEn: "Czech Republic", cats: "supermarketi police" },
  { img: "IGA_Drummoyne.jpg", name: "IGA Drummoyne", country: "Australija", countryEn: "Australia", cats: "supermarketi police" },
  { img: "ICA_Supermarket_Pelikan.jpg", name: "ICA Supermarket", country: "Švedska", countryEn: "Sweden", cats: "supermarketi police" },
  { img: "ASDA_England.jpg", name: "ASDA", country: "Engleska", countryEn: "England", cats: "supermarketi police" },
  { img: "Tesco.jpg", name: "Tesco", country: "UK", countryEn: "UK", cats: "supermarketi police" },
  { img: "Sephora.jpg", name: "Sephora", country: "Francuska", countryEn: "France", cats: "horeca police" },
  { img: "PoppyBudapest.jpg", name: "Poppy Store", country: "Mađarska", countryEn: "Hungary", cats: "supermarketi police" },
  { img: "LeclercFrance.jpg", name: "Leclerc", country: "Francuska", countryEn: "France", cats: "supermarketi police korpe" },
  { img: "AromaCG.jpg", name: "Aroma marketi", country: "Crna Gora", countryEn: "Montenegro", cats: "supermarketi police" },
  { img: "MesaraPlana.jpg", name: "Mesara Plana", country: "Srbija", countryEn: "Serbia", cats: "horeca" },
  { img: "KafeSoljica.jpg", name: "Kafe Šoljica", country: "Crna Gora", countryEn: "Montenegro", cats: "horeca" },
];

export default async function ReferencePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "reference" });
  const tCommon = await getTranslations({ locale, namespace: "common" });
  return (
    <SiteLayout currentPage="/reference" extraCss={["/reference.css"]} locale={locale}>
      {/* HERO */}
      <section className="reference-hero">
        <div className="reference-hero-bg" style={{ backgroundImage: "url('/assets/images/realizacije/EDEKAGermany2.jpg')" }}></div>
        <div className="reference-hero-overlay"></div>
        <div className="container">
          <div className="reference-hero-content">
            <nav className="breadcrumb" style={{ marginBottom: 20 }}>
              <Link href={`/${locale}/`} style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none" }}>{tCommon("pocetna")}</Link>
              <span style={{ color: "rgba(255,255,255,0.3)", margin: "0 8px" }}>/</span>
              <span style={{ color: "rgba(255,255,255,0.7)" }}>{t("breadcrumb")}</span>
            </nav>
            <h1>{t("h1")} <span className="highlight">{t("h1Highlight")}</span></h1>
            <p className="hero-desc">{t("heroDesc")}</p>
            <div className="reference-stats">
              <div className="stat-item"><span className="stat-number">37+</span><span className="stat-label">{t("stat0Label")}</span></div>
              <div className="stat-item"><span className="stat-number">15+</span><span className="stat-label">{t("stat1Label")}</span></div>
              <div className="stat-item"><span className="stat-number">Top</span><span className="stat-label">{t("stat2Label")}</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="reference-gallery-section">
        <div className="container">
          <div className="gallery-filters">
            <button className="filter-btn active" data-filter="all">{t("filterAll")}</button>
            <button className="filter-btn" data-filter="supermarketi">{t("filterSupermarketi")}</button>
            <button className="filter-btn" data-filter="police">{t("filterPolice")}</button>
            <button className="filter-btn" data-filter="korpe">{t("filterKorpe")}</button>
            <button className="filter-btn" data-filter="horeca">{t("filterHoreca")}</button>
          </div>

          <div className="brand-grid">
            {BRANDS.map((brand, i) => (
              <article key={i} className={`brand-card ${brand.cats}`} data-brand-index={i} tabIndex={0}>
                <div className="brand-card-media">
                  <img src={`/assets/images/reference/${brand.img}`} alt={`${brand.name} — ${locale === "en" ? brand.countryEn : brand.country}`} loading="lazy" decoding="async" />
                  <span className="card-zoom" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
                  </span>
                </div>
                <div className="brand-card-body">
                  <h3 className="brand-card-name">{brand.name}</h3>
                  <span className="brand-card-country">{locale === "en" ? brand.countryEn : brand.country}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band" style={{ background: "var(--navy)", padding: "60px 0", textAlign: "center" }}>
        <div className="container">
          <h2 style={{ color: "#fff", marginBottom: 20 }}>{t("ctaH2")}</h2>
          <p style={{ color: "rgba(255,255,255,0.8)", marginBottom: 30, maxWidth: 600, marginLeft: "auto", marginRight: "auto" }}>
            {t("ctaP")}
          </p>
          <Link href={`/${locale}/kontakt`} className="btn-primary">{t("ctaBtn")}</Link>
        </div>
      </section>

      <Script src="/reference.js" strategy="afterInteractive" />
    </SiteLayout>
  );
}
