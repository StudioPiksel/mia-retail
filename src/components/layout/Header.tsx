"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import type { MegaRjesenjaItem, MegaProizvodiItem } from "./SiteLayout";
import { localePath } from "@/i18n/paths";

const RJESENJA_ICONS: Record<string, React.ReactNode> = {
  supermarketi: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 9l1-5h16l1 5"/><path d="M4 9v11h16V9"/><path d="M9 20v-6h6v6"/></svg>,
  "mesnice-ribarnice": <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 4h16v6H4z"/><path d="M6 10v10"/><path d="M18 10v10"/><path d="M6 15h12"/></svg>,
  horeca: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 2v7a3 3 0 006 0V2"/><path d="M9 2v20"/><path d="M16 2c-1.5 1.5-2 4-2 6s.5 4 2 5v9"/></svg>,
  pekare: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 13a8 8 0 0116 0v3H4z"/><path d="M2 20h20"/></svg>,
  "apoteke-drogerije": <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 7v10M7 12h10"/><rect x="3" y="3" width="18" height="18" rx="3"/></svg>,
};

const DEFAULT_ICON = <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>;

export default function Header({
  currentPage = "",
  megaRjesenja = [],
  megaProizvodi = [],
}: {
  currentPage?: string;
  megaRjesenja?: MegaRjesenjaItem[];
  megaProizvodi?: MegaProizvodiItem[];
}) {
  const t = useTranslations("nav");
  const tu = useTranslations("utility");
  const locale = useLocale() as "me" | "en" | "sq";
  const headerRef = useRef<HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accOpen, setAccOpen] = useState<"rjesenja" | "proizvodi" | null>(null);

  function href(path: string) {
    return localePath(locale, path);
  }

  useEffect(() => {
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const onScroll = () => {
      if (window.scrollY > 50) header.classList.add("scrolled");
      else header.classList.remove("scrolled");
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const items = header.querySelectorAll<HTMLElement>(".has-mega");
    items.forEach((item) => {
      item.addEventListener("mouseenter", () => item.classList.add("is-open"));
      item.addEventListener("mouseleave", () => item.classList.remove("is-open"));
    });

    const megaItems = header.querySelectorAll<HTMLElement>(".mega-item[data-img]");
    megaItems.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        const img = el.dataset.img;
        const title = el.dataset.title;
        const desc = el.dataset.desc;
        const feature = header.querySelector<HTMLAnchorElement>("#megaFeatureRjesenja");
        if (!feature) return;
        const imgEl = feature.querySelector<HTMLElement>(".mega-feature-img");
        const titleEl = feature.querySelector<HTMLElement>(".mega-feature-title");
        const descEl = feature.querySelector<HTMLElement>(".mega-feature-desc");
        if (imgEl && img) imgEl.style.backgroundImage = `url('${img}')`;
        if (titleEl && title) titleEl.textContent = title;
        if (descEl && desc) descEl.textContent = desc;
        header.querySelectorAll(".mega-item").forEach(i => i.classList.remove("is-active"));
        el.classList.add("is-active");
      });
    });

    return () => window.removeEventListener("scroll", onScroll);
  }, [megaRjesenja]);

  const firstRjesenja = megaRjesenja[0];

  const navLinks = [
    { path: "/pomoc-u-izboru", label: t("pomocUizboru") },
    { path: "/realizacije", label: t("realizacije") },
    { path: "/dizajn-enterijera", label: t("dizajnEnterijera") },
    { path: "/o-nama", label: t("oNama") },
    { path: "/blog", label: t("blog") },
    { path: "/kontakt", label: t("kontakt") },
  ];

  return (
    <>
      {/* UTILITY BAR */}
      <div className="utility-bar" id="utilityBar">
        <div className="utility-container">
          <div className="utility-left">
            <span className="utility-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6z"/></svg>
              <a href="tel:+38267038777">+382 67 038 777</a>
            </span>
            <span className="utility-divider"></span>
            <span className="utility-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              <a href="mailto:info@miaretailsolutions.com">info@miaretailsolutions.com</a>
            </span>
          </div>
          <div className="utility-right">
            <span className="utility-item utility-location">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
              {tu("location")}
            </span>
            <span className="utility-divider"></span>
            <span className="utility-item utility-hours">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              {tu("hours")}
            </span>
            <span className="utility-divider"></span>
            <LanguageSwitcher />
          </div>
        </div>
      </div>

      {/* HEADER */}
      <header className="site-header" id="siteHeader" ref={headerRef}>
        <div className="header-container">
          <Link href={href("/")} className="logo-link" aria-label="MIA Retail Solutions">
            <Image src="/assets/images/logo/mia-retail-solutions-vectorized-clean.svg" alt="MIA Retail Solutions" className="logo" width={160} height={40} priority />
          </Link>

          <nav className={`main-nav${mobileOpen ? " is-open" : ""}`} aria-label="Main navigation">
            <ul className="nav-list">
              {/* RJEŠENJA / SOLUTIONS — dynamic from DB */}
              <li className="nav-item has-mega" data-mega="rjesenja">
                <a href="#" className="nav-link">
                  {t("rjesenja")} <svg width="10" height="6" viewBox="0 0 10 6" fill="none"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
                <div className="mega-menu mega-menu--rjesenja">
                  <div className="mega-inner">
                    <div className="mega-list">
                      <span className="mega-eyebrow">{t("rjesenjaPoIndustriji")}</span>
                      {megaRjesenja.map((item) => (
                        <a
                          key={item.slug}
                          href={href(`/rjesenja/${item.slug}`)}
                          className={`mega-item${currentPage === `/rjesenja/${item.slug}` ? " is-active" : ""}`}
                          data-img={item.img}
                          data-title={item.title}
                          data-desc={item.desc}
                        >
                          <span className="mega-item-icon">{RJESENJA_ICONS[item.slug] ?? DEFAULT_ICON}</span>
                          <span className="mega-item-text"><strong>{item.title}</strong><small>{item.sub}</small></span>
                        </a>
                      ))}
                    </div>
                    {firstRjesenja && (
                      <a href={href(`/rjesenja/${firstRjesenja.slug}`)} className="mega-feature" id="megaFeatureRjesenja">
                        <span className="mega-feature-img" style={{ backgroundImage: `url('${firstRjesenja.img}')` }}></span>
                        <span className="mega-feature-body">
                          <strong className="mega-feature-title">{firstRjesenja.title}</strong>
                          <span className="mega-feature-desc">{firstRjesenja.desc}</span>
                          <span className="mega-feature-cta">{t("pogledajteRjesenje")} <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></span>
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </li>

              {/* PROIZVODI / PRODUCTS — dynamic from DB */}
              <li className="nav-item has-mega" data-mega="proizvodi">
                <a href="#" className="nav-link">
                  {t("proizvodi")} <svg width="10" height="6" viewBox="0 0 10 6" fill="none"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
                <div className="mega-menu mega-menu--proizvodi">
                  <div className="mega-grid">
                    {megaProizvodi.map((item) => (
                      <a key={item.slug} href={href(`/proizvodi/${item.slug}`)} className="mega-card">
                        <span className="mega-card-thumb"><img src={item.img} alt={item.title} loading="lazy" decoding="async" /></span>
                        <span className="mega-card-text"><strong>{item.title}</strong><small>{item.sub}</small></span>
                      </a>
                    ))}
                  </div>
                  <div className="mega-foot">
                    <span>{t("trazitenesto")}</span>
                    <a href={href("/katalog")} className="mega-foot-link">{t("cijeli katalog")} <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></a>
                  </div>
                </div>
              </li>

              {navLinks.map((item) => (
                <li key={item.path} className="nav-item">
                  <Link href={href(item.path)} className={`nav-link${currentPage === item.path ? " is-current" : ""}`}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <a href={href("/kontakt")} className="header-cta">
              <span className="cta-text">{t("zatrazitePonudu")}</span>
              <svg className="cta-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </a>
          </div>

          <button
            className={`mobile-menu-toggle${mobileOpen ? " is-open" : ""}`}
            aria-label={mobileOpen ? t("zatvoriMeni") : t("otvoriMeni")}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(prev => !prev)}
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>

      {/* MOBILE DRAWER */}
      <div className={`mnav-backdrop${mobileOpen ? " is-open" : ""}`} onClick={() => setMobileOpen(false)} />
      <div className={`mnav${mobileOpen ? " is-open" : ""}`} aria-hidden={!mobileOpen}>
        <div className="mnav-head">
          <span className="mnav-head-title">{t("meni")}</span>
          <button className="mnav-close" onClick={() => setMobileOpen(false)} aria-label={t("zatvoriMeni")}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div className="mnav-body">
          {/* Solutions accordion */}
          <div className={`mnav-acc${accOpen === "rjesenja" ? " is-open" : ""}`}>
            <button className="mnav-acc-trigger" onClick={() => setAccOpen(a => a === "rjesenja" ? null : "rjesenja")}>
              {t("rjesenja")}
              <svg className="mnav-chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <div className="mnav-acc-panel">
              <div className="mnav-acc-inner">
                {megaRjesenja.map(item => (
                  <a key={item.slug} href={href(`/rjesenja/${item.slug}`)} className="mnav-sub" onClick={() => setMobileOpen(false)}>
                    <span className="mnav-sub-thumb" style={{ backgroundImage: `url('${item.img}')` }} />
                    <span className="mnav-sub-text"><strong>{item.title}</strong><small>{item.sub}</small></span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Products accordion */}
          <div className={`mnav-acc${accOpen === "proizvodi" ? " is-open" : ""}`}>
            <button className="mnav-acc-trigger" onClick={() => setAccOpen(a => a === "proizvodi" ? null : "proizvodi")}>
              {t("proizvodi")}
              <svg className="mnav-chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <div className="mnav-acc-panel">
              <div className="mnav-acc-inner">
                {megaProizvodi.map(item => (
                  <a key={item.slug} href={href(`/proizvodi/${item.slug}`)} className="mnav-sub" onClick={() => setMobileOpen(false)}>
                    <span className="mnav-sub-thumb" style={{ backgroundImage: `url('${item.img}')` }} />
                    <span className="mnav-sub-text"><strong>{item.title}</strong><small>{item.sub}</small></span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Other pages */}
          {navLinks.map(link => (
            <a key={link.path} href={href(link.path)} className="mnav-link" onClick={() => setMobileOpen(false)}>{link.label}</a>
          ))}

          {/* Language switcher in mobile */}
          <div className="mnav-lang">
            <LanguageSwitcher />
          </div>
        </div>

        <div className="mnav-foot">
          <a href={href("/kontakt")} className="mnav-cta" onClick={() => setMobileOpen(false)}>
            {t("zatrazitePonudu")}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </a>
          <a href="tel:+38267038777" className="mnav-phone">+382 67 038 777</a>
        </div>
      </div>
    </>
  );
}
