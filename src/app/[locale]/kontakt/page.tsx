import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import SiteLayout from "@/components/layout/SiteLayout";
import KontaktForm from "./KontaktForm";
import Link from "next/link";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";
  return {
    title: isEn ? "Contact | MIA Retail Solutions" : "Kontakt | MIA Retail Solutions",
    description: isEn
      ? "Contact us for free consultations and equipment quotes for your venue."
      : "Kontaktirajte nas za besplatne konsultacije i ponudu opreme za vaš objekat.",
  };
}

export default async function KontaktPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "kontakt" });
  const tc = await getTranslations({ locale, namespace: "common" });

  return (
    <SiteLayout currentPage="/kontakt" locale={locale}>
      <section className="solution-hero blog-index-hero">
        <div className="container">
          <nav className="breadcrumb" style={{ marginBottom: 20 }}>
            <Link href={`/${locale}/`} style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none" }}>{tc("pocetna")}</Link>
            <span style={{ color: "rgba(255,255,255,0.3)", margin: "0 8px" }}>/</span>
            <span style={{ color: "rgba(255,255,255,0.7)" }}>{t("posaljiUpit")}</span>
          </nav>
          <div className="solution-hero-content">
            <h1>{t("heroH1")}<br /><em>{t("heroH1Highlight")}</em></h1>
            <p className="hero-desc">{t("heroDesc")}</p>
          </div>
        </div>
      </section>

      <section style={{ padding: "80px 0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 48, alignItems: "start" }}>
            {/* Contact info */}
            <div>
              <h2 style={{ fontSize: 28, fontWeight: 700, color: "var(--navy)", marginBottom: 32 }}>{t("kontaktInfo")}</h2>
              {[
                { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>, label: t("adresa"), value: t("adresaValue") },
                { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6z"/></svg>, label: t("telefon"), value: "+382 67 038 777" },
                { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>, label: t("email"), value: "info@miaretailsolutions.com" },
                { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>, label: t("radnoVrijeme"), value: t("radnoVrijemeValue") },
              ].map((item) => (
                <div key={item.label} style={{ display: "flex", gap: 16, marginBottom: 28, alignItems: "flex-start" }}>
                  <div style={{ width: 48, height: 48, background: "var(--mint)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: "var(--teal)" }}>
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "var(--gray-500)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 4 }}>{item.label}</div>
                    <div style={{ fontSize: 16, color: "var(--navy)", whiteSpace: "pre-line" }}>{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Form — client component */}
            <KontaktForm />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
