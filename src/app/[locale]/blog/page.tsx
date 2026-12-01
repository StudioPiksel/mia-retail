import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import SiteLayout from "@/components/layout/SiteLayout";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { localField } from "@/lib/locale-db";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";
  return {
    title: isEn ? "Blog & Guides | MIA Retail Solutions" : "Blog & Vodiči | MIA Retail Solutions",
    description: isEn
      ? "Practical tips and industry insights for retail and HoReCa equipment."
      : "Kratki tekstovi iz naše svakodnevne prakse koji vam pomažu da bolje razumijete opremu.",
  };
}

export default async function BlogPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ cat?: string }>;
}) {
  const { locale } = await params;
  const { cat } = await searchParams;
  const t = await getTranslations({ locale, namespace: "blog" });
  const tc = await getTranslations({ locale, namespace: "common" });

  const posts = await prisma.blogPost.findMany({
    where: {
      published: true,
      ...(cat && cat !== "Sve" ? { category: cat } : {}),
    },
    orderBy: { publishedAt: "desc" },
  });

  const categories = ["Sve", "Vodiči", "Analize", "Trendovi"];
  const activeCategory = cat || "Sve";
  const [featured, ...rest] = posts;
  const dateLocale = locale === "en" ? "en-GB" : "sr-Latn";

  return (
    <SiteLayout currentPage="/blog" extraCss={["/blog-article.css"]} locale={locale}>
      {/* HERO */}
      <section className="solution-hero blog-index-hero">
        <div className="container">
          <nav className="breadcrumb" style={{ marginBottom: 20 }}>
            <Link href={`/${locale}/`} style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none" }}>{tc("pocetna")}</Link>
            <span style={{ color: "rgba(255,255,255,0.3)", margin: "0 8px" }}>/</span>
            <span style={{ color: "rgba(255,255,255,0.7)" }}>Blog</span>
          </nav>
          <div className="solution-hero-content">
            <h1>{t("heroH1")}<br /><em>{t("heroH1Highlight")}</em></h1>
            <p className="hero-desc">{t("heroDesc")}</p>
          </div>
        </div>
      </section>

      {/* BLOG GRID */}
      <section className="blog-index-section">
        <div className="container">
          <div className="blog-filters">
            {categories.map((c) => (
              <Link
                key={c}
                href={c === "Sve" ? `/${locale}/blog` : `/${locale}/blog?cat=${encodeURIComponent(c)}`}
                className={`blog-filter${activeCategory === c ? " active" : ""}`}
                style={{ textDecoration: "none" }}
              >
                {c}
              </Link>
            ))}
          </div>

          <div className="blog-grid blog-grid--index">
            {featured && (
              <Link href={`/${locale}/blog/${featured.slug}`} className="blog-card blog-card--featured" data-category={featured.category}>
                <span className="blog-card-image">
                  <span className="blog-category">{featured.category}</span>
                  {featured.thumbnail && <img src={featured.thumbnail} alt={localField(featured as Record<string, unknown>, "title", locale)} loading="lazy" decoding="async" />}
                </span>
                <span className="blog-card-body">
                  {featured.publishedAt && (
                    <time>{new Date(featured.publishedAt).toLocaleDateString(dateLocale, { day: "numeric", month: "long", year: "numeric" })}</time>
                  )}
                  <h3>{localField(featured as Record<string, unknown>, "title", locale)}</h3>
                  {featured.excerpt && <p>{localField(featured as Record<string, unknown>, "excerpt", locale)}</p>}
                  <span className="blog-read-more">{locale === "en" ? "Read article" : locale === "sq" ? "Lexo artikullin" : "Pročitajte članak"} &rarr;</span>
                </span>
              </Link>
            )}

            {rest.map((post) => (
              <Link key={post.id} href={`/${locale}/blog/${post.slug}`} className="blog-card" data-category={post.category}>
                <span className="blog-card-image">
                  <span className="blog-category">{post.category}</span>
                  {post.thumbnail && <img src={post.thumbnail} alt={localField(post as Record<string, unknown>, "title", locale)} loading="lazy" decoding="async" />}
                </span>
                <span className="blog-card-body">
                  {post.publishedAt && (
                    <time>{new Date(post.publishedAt).toLocaleDateString(dateLocale, { day: "numeric", month: "long", year: "numeric" })}</time>
                  )}
                  <h3>{localField(post as Record<string, unknown>, "title", locale)}</h3>
                  {post.excerpt && <p>{localField(post as Record<string, unknown>, "excerpt", locale)}</p>}
                  <span className="blog-read-more">{locale === "en" ? "Read" : locale === "sq" ? "Lexo" : "Pročitajte"} &rarr;</span>
                </span>
              </Link>
            ))}

            {posts.length === 0 && (
              <p style={{ color: "#6B7B8A", padding: "40px 0" }}>{t("nemaPostova")}</p>
            )}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
