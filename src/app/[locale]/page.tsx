export const dynamic = "force-dynamic";
import type { Metadata } from "next";
import SiteLayout from "@/components/layout/SiteLayout";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import HeroForm from "@/components/HeroForm";
import { getTranslations } from "next-intl/server";

const DEFAULT_SEO = {
  title: "MIA Retail Solutions — Partner za opremanje maloprodajnih i HoReCa objekata",
  description: "Projektujemo, isporučujemo i montiramo kompletnu opremu maloprodajnih i HoReCa prostora na ključ. 200+ projekata na 3 kontinenta.",
  ogImage: "/assets/images/logo/mia-og-image.jpg",
};

export async function generateMetadata(): Promise<Metadata> {
  const s = await prisma.settings.findUnique({ where: { key: "homepage_seo" } });
  let seo = DEFAULT_SEO;
  try { if (s) seo = { ...DEFAULT_SEO, ...JSON.parse(s.value) }; } catch {}
  return {
    title: seo.title,
    description: seo.description,
    openGraph: {
      title: seo.title,
      description: seo.description,
      images: seo.ogImage ? [{ url: seo.ogImage, width: 1200, height: 630 }] : [],
      type: "website",
      url: "https://miaretailsolutions.com",
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: seo.ogImage ? [seo.ogImage] : [],
    },
  };
}

const DEFAULT_HERO = {
  eyebrow: "Partner za opremanje na ključ",
  h1: "Vaš objekat, spreman",
  h1Highlight: "na dan otvaranja",
  subtitle: "Projektujemo, isporučujemo i montiramo kompletnu opremu maloprodajnih i HoReCa prostora. Radimo s lancima koji ne trpe kašnjenje — Lidl, IKEA, Carrefour, SPAR.",
  stats: [
    { num: "200+", label: "Realizovanih projekata" },
    { num: "3", label: "Kontinenta" },
    { num: "15+", label: "Godina iskustva" },
  ],
  slides: ["puglia-inox-1.jpg","puglia-inox-2.jpg","puglia-inox-3.jpg","esthederm.jpg","MINIEKOCOLORE.Leclerc2.jpg","ICASupermarketPelikan.jpg","PoppyBudapest2.jpg","1764661906919.jpg","ConadItaly1.jpg"],
};

const DEFAULT_CLIENTS = [
  {src:"/assets/images/clients/Logo-Lidl.webp",alt:"Lidl"},{src:"/assets/images/clients/IKEA-Logo-400x225.webp",alt:"IKEA"},{src:"/assets/images/clients/carrefour-logo-385x300.webp",alt:"Carrefour"},{src:"/assets/images/clients/Logo-Spar.webp",alt:"SPAR"},{src:"/assets/images/clients/Logo-Konzum-400x84.webp",alt:"Konzum"},{src:"/assets/images/clients/aldi-logo.webp",alt:"Aldi"},{src:"/assets/images/clients/Logo-Coop-400x159.webp",alt:"Coop"},{src:"/assets/images/clients/Logo-Knauf-400x83.webp",alt:"Kaufland"},{src:"/assets/images/clients/nestle-4-logo-png-transparent-300x300.webp",alt:"Nestlé"},{src:"/assets/images/clients/Logo-Loreal.webp",alt:"L'Oréal"},{src:"/assets/images/clients/InterContinentalLogo.svg-400x155.webp",alt:"InterContinental"},{src:"/assets/images/clients/Magyar_Telekom-Logo.wine_-400x267.webp",alt:"Magyar Telekom"},
];

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "homepage" });

  const [blogPosts, homepageHeroSetting, homepageClientsSetting, homepageValuesSetting, homepageIndustriesSetting, homepageRealizacijeSetting, homepageDizajnSetting, homepageProcessSetting, homepagePartnersSetting] = await Promise.all([
    prisma.blogPost.findMany({
      where: { published: true },
      orderBy: { publishedAt: "desc" },
      take: 3,
      select: { slug: true, title: true, excerpt: true, category: true, thumbnail: true, publishedAt: true },
    }),
    prisma.settings.findUnique({ where: { key: "homepage_hero" } }),
    prisma.settings.findUnique({ where: { key: "homepage_clients" } }),
    prisma.settings.findUnique({ where: { key: "homepage_values" } }),
    prisma.settings.findUnique({ where: { key: "homepage_industries" } }),
    prisma.settings.findUnique({ where: { key: "homepage_realizacije" } }),
    prisma.settings.findUnique({ where: { key: "homepage_dizajn" } }),
    prisma.settings.findUnique({ where: { key: "homepage_process" } }),
    prisma.settings.findUnique({ where: { key: "homepage_partners" } }),
  ]);

  const DEFAULT_HERO = {
    eyebrow: t("hero.eyebrow"),
    h1: t("hero.h1"),
    h1Highlight: t("hero.h1Highlight"),
    subtitle: t("hero.subtitle"),
    stats: [
      { num: "200+", label: t("hero.stat0Label") },
      { num: "3", label: t("hero.stat1Label") },
      { num: "15+", label: t("hero.stat2Label") },
    ],
    slides: ["puglia-inox-1.jpg","puglia-inox-2.jpg","puglia-inox-3.jpg","esthederm.jpg","MINIEKOCOLORE.Leclerc2.jpg","ICASupermarketPelikan.jpg","PoppyBudapest2.jpg","1764661906919.jpg","ConadItaly1.jpg"],
  };

  // DB settings store Montenegrin text — only apply overrides for the primary locale.
  // For other locales, use translated message defaults (Phase 2 will add bilingual DB support).
  const applyDbOverride = locale === "me";

  let heroData = DEFAULT_HERO;
  try { if (applyDbOverride && homepageHeroSetting) heroData = { ...DEFAULT_HERO, ...JSON.parse(homepageHeroSetting.value) }; } catch {}

  let clients = DEFAULT_CLIENTS;
  try { if (homepageClientsSetting) clients = JSON.parse(homepageClientsSetting.value); } catch {}

  const DEFAULT_VALUES = {
    eyebrow: t("values.eyebrow"),
    h2: t("values.h2"),
    h2Highlight: t("values.h2Highlight"),
    desc: t("values.desc"),
    cards: [
      { title: t("values.card0Title"), desc: t("values.card0Desc") },
      { title: t("values.card1Title"), desc: t("values.card1Desc") },
      { title: t("values.card2Title"), desc: t("values.card2Desc") },
    ],
  };
  let valuesData = DEFAULT_VALUES;
  try { if (applyDbOverride && homepageValuesSetting) valuesData = { ...DEFAULT_VALUES, ...JSON.parse(homepageValuesSetting.value) }; } catch {}

  const DEFAULT_INDUSTRIES = {
    eyebrow: t("industries.eyebrow"),
    h2: t("industries.h2"),
    h2Highlight: t("industries.h2Highlight"),
    cards: [
      { href: "/rjesenja/supermarketi", img: "/assets/images/projects/Aromamarketi2.jpg", title: t("industries.card0Title"), desc: t("industries.card0Desc") },
      { href: "/rjesenja/mesnice-ribarnice", img: "/assets/images/projects/MesaraPlana.jpg", title: t("industries.card1Title"), desc: t("industries.card1Desc") },
      { href: "/rjesenja/horeca", img: "/assets/images/projects/RestoranVojvodeStepe.jpg", title: t("industries.card2Title"), desc: t("industries.card2Desc") },
      { href: "/rjesenja/pekare", img: "/assets/images/projects/KafeSoljica3.jpg", title: t("industries.card3Title"), desc: t("industries.card3Desc") },
      { href: "/rjesenja/apoteke-drogerije", img: "/assets/images/projects/Apoteka-drogerija.jpg", title: t("industries.card4Title"), desc: t("industries.card4Desc") },
    ],
  };
  let industriesData = DEFAULT_INDUSTRIES;
  try { if (applyDbOverride && homepageIndustriesSetting) industriesData = { ...DEFAULT_INDUSTRIES, ...JSON.parse(homepageIndustriesSetting.value) }; } catch {}

  const DEFAULT_REALIZACIJE = {
    eyebrow: t("realizacije.eyebrow"),
    h2: t("realizacije.h2"),
    h2Highlight: t("realizacije.h2Highlight"),
    p: t("realizacije.p"),
    stats: [
      { num: "12+", label: t("realizacije.stat0Label") },
      { num: "200+", label: t("realizacije.stat1Label") },
      { num: "98%", label: t("realizacije.stat2Label") },
    ],
    btnLabel: t("realizacije.btnLabel"),
    btnHref: "/reference",
    slides: [
      { img: "/assets/images/realizacije/EDEKAGermany2.jpg", alt: "EDEKA — Njemačka" },
      { img: "/assets/images/realizacije/ConadItaly1.jpg", alt: "Conad — Italija" },
      { img: "/assets/images/realizacije/Sephora.jpg", alt: "Sephora" },
      { img: "/assets/images/realizacije/CarrefourFrance.jpg", alt: "Carrefour — Francuska" },
      { img: "/assets/images/realizacije/PoppyBudapest2.jpg", alt: "Poppy — Budimpešta" },
      { img: "/assets/images/realizacije/GlobusPilsen.jpg", alt: "Globus — Pilsen" },
    ],
  };
  let realizacijeData = DEFAULT_REALIZACIJE;
  try { if (applyDbOverride && homepageRealizacijeSetting) realizacijeData = { ...DEFAULT_REALIZACIJE, ...JSON.parse(homepageRealizacijeSetting.value) }; } catch {}

  const DEFAULT_DIZAJN = {
    eyebrow: t("dizajn.eyebrow"),
    h2: t("dizajn.h2"),
    h2Highlight: t("dizajn.h2Highlight"),
    lead: t("dizajn.lead"),
    services: [
      t("dizajn.service0"),
      t("dizajn.service1"),
      t("dizajn.service2"),
      t("dizajn.service3"),
    ],
    nota: t("dizajn.nota"),
    btnLabel: t("dizajn.btnLabel"),
    btnHref: "/dizajn-enterijera",
  };
  let dizajnData = DEFAULT_DIZAJN;
  try { if (applyDbOverride && homepageDizajnSetting) dizajnData = { ...DEFAULT_DIZAJN, ...JSON.parse(homepageDizajnSetting.value) }; } catch {}

  const DEFAULT_PROCESS = {
    eyebrow: t("process.eyebrow"),
    h2: t("process.h2"),
    h2Highlight: t("process.h2Highlight"),
    desc: t("process.desc"),
    steps: [
      { num: "01", title: t("process.step0Title"), desc: t("process.step0Desc") },
      { num: "02", title: t("process.step1Title"), desc: t("process.step1Desc") },
      { num: "03", title: t("process.step2Title"), desc: t("process.step2Desc") },
      { num: "04", title: t("process.step3Title"), desc: t("process.step3Desc") },
    ],
    stats: [
      { num: t("process.stat0Num"), label: t("process.stat0Label") },
      { num: t("process.stat1Num"), label: t("process.stat1Label") },
      { num: t("process.stat2Num"), label: t("process.stat2Label") },
      { num: t("process.stat3Num"), label: t("process.stat3Label") },
    ],
  };
  let processData = DEFAULT_PROCESS;
  try { if (applyDbOverride && homepageProcessSetting) processData = { ...DEFAULT_PROCESS, ...JSON.parse(homepageProcessSetting.value) }; } catch {}

  // slides can be full URLs (from Blob) or just filenames (legacy)
  const slides = heroData.slides.map(s => s.startsWith("/") || s.startsWith("http") ? s : `/assets/images/hero/${s}`);
  const designItems = [
    {src:"/assets/images/design/dzyuba/Foxi_supermarket.webp",caption:"Foxi supermarket"},{src:"/assets/images/design/witt/Aroma_marketi.jpg",caption:"Aroma marketi"},{src:"/assets/images/design/dzyuba/Agrohub_Tbilisi.webp",caption:"Agrohub · Tbilisi"},{src:"/assets/images/design/witt/Mesara_Plana.jpg",caption:"Mesara Plana"},{src:"/assets/images/design/dzyuba/Galmart_Uzbekistan.webp",caption:"Galmart · Uzbekistan"},{src:"/assets/images/design/witt/Restoran_Flamingo.jpg",caption:"Restoran Flamingo"},{src:"/assets/images/design/dzyuba/Vinoteca.webp",caption:"Vinoteca"},{src:"/assets/images/design/witt/Kafe_Soljica_projektovanje.jpg",caption:"Kafe Šoljica"},{src:"/assets/images/design/dzyuba/Magnum_Ukraine.webp",caption:"Magnum · Ukrajina"},{src:"/assets/images/design/witt/Restoran_Vojvode_Stepe.jpg",caption:"Restoran Vojvode Stepe"},{src:"/assets/images/design/dzyuba/Smako_market.webp",caption:"Smako market"},{src:"/assets/images/design/witt/Aroma_marketi_2.jpg",caption:"Aroma marketi"},{src:"/assets/images/design/dzyuba/Selecto.webp",caption:"Selecto"},{src:"/assets/images/design/dzyuba/Ultramarket.webp",caption:"Ultramarket"},
  ];
  const DEFAULT_PARTNERS = [
    {src:"/assets/images/partners/ITAB.jpg",name:"ITAB"},{src:"/assets/images/partners/HLLogotype100CMYKWhiteBlueBackground.jpg",name:"HL Display"},{src:"/assets/images/partners/Rabtrolley.png",name:"Rabtrolley"},{src:"/assets/images/partners/GOST.png",name:"Go-St"},{src:"/assets/images/partners/WISECOOLING.webp",name:"Wise Cooling"},{src:"/assets/images/partners/Plastimark.webp",name:"Plastimark"},{src:"/assets/images/partners/d&k-logo(1).png",name:"DK Technology"},{src:"/assets/images/partners/IdeamInox_PugliaInox_logo-1(1).png",name:"Ideam Inox"},{src:"/assets/images/partners/Promming.png",name:"Promming"},{src:"/assets/images/partners/damix_logo(2).jpg",name:"Damix"},
  ];
  let suppliers = DEFAULT_PARTNERS;
  try { if (homepagePartnersSetting) suppliers = JSON.parse(homepagePartnersSetting.value); } catch {}

  return (
    <SiteLayout locale={locale}>
      {/* HERO */}
      <section className="hero" id="hero">
        <div className="hero-slideshow">
          {slides.map((slide, i) => (
            <div key={slide} className={`hero-slide${i === 0 ? " active" : ""}`} style={{ backgroundImage: `url('${slide}')` }} />
          ))}
        </div>
        <div className="hero-overlay"></div>
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">{heroData.h1} <span className="highlight">{heroData.h1Highlight}</span></h1>
            <p className="hero-subtitle">{heroData.subtitle}</p>
            <div className="hero-stats">
              {heroData.stats.map((s, i) => (
                <div key={i} className="stat"><span className="stat-number">{s.num}</span><span className="stat-label">{s.label}</span></div>
              ))}
            </div>
          </div>
          <div className="hero-form-wrapper">
            <HeroForm />
          </div>
        </div>
      </section>

      {/* BRAND STRIP */}
      <section className="brand-strip">
        <div className="container">
          <p className="brand-strip-label">{t("brandStrip.label")}</p>
          <div className="logo-carousel"><div className="logo-track">
            {[...clients, ...clients].map((c, i) => <img key={i} src={c.src} alt={c.alt} loading="lazy" decoding="async" />)}
          </div></div>

        </div>
      </section>

      {/* VALUES */}
      <section className="values" id="values">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">{valuesData.eyebrow}</span>
            <h2>{valuesData.h2} <span className="highlight">{valuesData.h2Highlight}</span></h2>
            <p className="section-desc">{valuesData.desc}</p>
          </div>
          <div className="values-grid">
            {valuesData.cards.map((card, i) => (
              <div key={i} className="value-card">
                <div className="value-icon">
                  {i === 0 && <svg width="48" height="48" viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#E6F7F3"/><path d="M24 14v20M14 24h20" stroke="#0F766E" strokeWidth="2.5" strokeLinecap="round"/><circle cx="24" cy="24" r="10" stroke="#0F766E" strokeWidth="2"/></svg>}
                  {i === 1 && <svg width="48" height="48" viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#E6F7F3"/><path d="M16 32l6-6 4 4 8-8" stroke="#0F766E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/><rect x="12" y="14" width="24" height="20" rx="3" stroke="#0F766E" strokeWidth="2"/></svg>}
                  {i === 2 && <svg width="48" height="48" viewBox="0 0 48 48" fill="none"><rect width="48" height="48" rx="12" fill="#E6F7F3"/><path d="M24 18v6l4 2" stroke="#0F766E" strokeWidth="2.5" strokeLinecap="round"/><circle cx="24" cy="24" r="10" stroke="#0F766E" strokeWidth="2"/></svg>}
                </div>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="industries" id="industries">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">{industriesData.eyebrow}</span>
            <h2>{industriesData.h2} <span className="highlight">{industriesData.h2Highlight}</span></h2>
          </div>
          <div className="industries-grid">
            {industriesData.cards.map((item) => (
              <a key={item.href} href={item.href} className="industry-card">
                <div className="industry-bg"><img src={item.img} alt={item.title} loading="lazy" decoding="async" /></div>
                <div className="industry-overlay"></div>
                <div className="industry-content"><h3>{item.title}</h3><p>{item.desc}</p><span className="industry-link">{t("industries.industryLink")} <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></span></div>
              </a>
            ))}
            <a href={`/${locale}/kontakt`} className="industry-card industry-card--cta">
              <div className="industry-cta-content">
                <div className="industry-cta-icon"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></div>
                <h3>{t("industries.ctaH3")}</h3>
                <p>{t("industries.ctaP")}</p>
                <span className="industry-cta-btn">{t("industries.ctaBtn")} <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* REALIZACIJE */}
      <section className="realizacije" id="realizacije">
        <div className="realizacije-bg">
          {realizacijeData.slides.map((s, i) => (
            <div key={i} className={`slider-slide${i===0?" active":""}`} data-index={i}><img src={s.img} alt={s.alt} decoding="async" loading="lazy" /></div>
          ))}
        </div>
        <div className="realizacije-overlay"></div>
        <div className="realizacije-content">
          <div className="realizacije-text">
            <span className="section-eyebrow">{realizacijeData.eyebrow}</span>
            <h2>{realizacijeData.h2} <span className="highlight">{realizacijeData.h2Highlight}</span></h2>
            <p>{realizacijeData.p}</p>
            <div className="realizacije-stats">
              {realizacijeData.stats.map((s, i) => (
                <div key={i} className="real-stat"><strong>{s.num}</strong><span>{s.label}</span></div>
              ))}
            </div>
            <Link href={realizacijeData.btnHref} className="btn-primary btn-shine">{realizacijeData.btnLabel} <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></Link>
          </div>
          <div className="realizacije-slider-info">
            <span className="slider-title">{realizacijeData.slides[0]?.alt ?? ""}</span>
            <div className="slider-dots">
              {realizacijeData.slides.map((_, i) => <button key={i} className={`slider-dot${i===0?" active":""}`} data-slide={i}></button>)}
            </div>
          </div>
        </div>
      </section>

      {/* DESIGN TEASER */}
      <section className="design-section design-teaser" id="dizajn">
        <div className="container">
          <div className="design-intro">
            <span className="section-eyebrow">{dizajnData.eyebrow}</span>
            <h2>{dizajnData.h2} <span className="highlight">{dizajnData.h2Highlight}</span></h2>
            <p className="lead">{dizajnData.lead}</p>
            <div className="design-services">
              {dizajnData.services.map((s) => (
                <div key={s} className="service-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><polyline points="20 6 9 17 4 12"/></svg><span>{s}</span></div>
              ))}
            </div>
          </div>
        </div>
        <div className="design-strip">
          <div className="design-strip-track">
            {[...designItems,...designItems].map((item,i)=>(
              <div key={i} className="studio-item design-strip-item" data-caption={item.caption}>
                <img src={item.src} alt={item.caption} loading="lazy" decoding="async" />
                <span className="studio-item-zoom"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></span>
                <div className="studio-item-overlay"><span>{item.caption}</span></div>
              </div>
            ))}
          </div>
        </div>
        <div className="container">
          <div className="design-teaser-actions">
            <span className="design-teaser-note">{dizajnData.nota}</span>
            <Link href={dizajnData.btnHref} className="btn-primary">{dizajnData.btnLabel} <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></Link>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="process" id="process">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">{processData.eyebrow}</span>
            <h2>{processData.h2} <span className="highlight">{processData.h2Highlight}</span></h2>
            <p className="section-desc">{processData.desc}</p>
          </div>
          <div className="process-steps">
            {processData.steps.map((step, i) => (
              <>
                {i > 0 && <div key={`c-${i}`} className="process-connector"></div>}
                <div key={step.num} className="process-step">
                  <div className="step-number">{step.num}</div>
                  <h4>{step.title}</h4>
                  <p>{step.desc}</p>
                </div>
              </>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-banner">
        <div className="container">
          <div className="stats-grid">
            {processData.stats.map((stat, i) => (
              <div key={i} className="stat-item">
                <span className="stat-number">{stat.num}</span>
                <span className="stat-text">{stat.label.split("\n").map((line, j) => (
                  <span key={j}>{line}{j < stat.label.split("\n").length - 1 && <br />}</span>
                ))}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLOG */}
      <section className="blog-section" id="blog">
        <div className="container">
          <div className="blog-header">
            <div className="blog-header-text"><span className="section-eyebrow">{t("blog.eyebrow")}</span><h2>{t("blog.h2")} <span className="highlight">{t("blog.h2Highlight")}</span></h2></div>
            <Link href={`/${locale}/blog`} className="blog-all-link">{t("blog.allArticles")} <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></Link>
          </div>
          <div className="blog-grid">
            {blogPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="blog-card" data-category={post.category}>
                <span className="blog-card-image">
                  <span className="blog-category">{post.category}</span>
                  {post.thumbnail && <img src={post.thumbnail} alt={post.title} loading="lazy" decoding="async" />}
                </span>
                <span className="blog-card-body">
                  {post.publishedAt && <time>{new Date(post.publishedAt).toLocaleDateString(t("blog.dateLocale"),{day:"numeric",month:"long",year:"numeric"})}</time>}
                  <h3>{post.title}</h3>
                  {post.excerpt && <p>{post.excerpt}</p>}
                  <span className="blog-read-more">{t("blog.readArticle")} &rarr;</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WIZARD CTA */}
      <section className="wizard-banner">
        <div className="container"><div className="wizard-content">
          <h3>{t("wizard.h3")}</h3>
          <p>{t("wizard.p")}</p>
          <Link href={`/${locale}/pomoc-u-izboru`} className="btn-primary">{t("wizard.btn")} →</Link>
        </div></div>
      </section>

      {/* SUPPLIERS */}
      <section className="suppliers" id="suppliers">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">{t("suppliers.eyebrow")}</span>
            <h2>{t("suppliers.h2")} <span className="highlight">{t("suppliers.h2Highlight")}</span></h2>
            <p className="section-desc">{t("suppliers.desc")}</p>
          </div>
          <div className="suppliers-grid">
            {suppliers.map((s)=>(
              <div key={s.name} className="supplier-card"><img src={s.src} alt={s.name} loading="lazy" decoding="async" /><span>{s.name}</span></div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
