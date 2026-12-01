"use client";
import { useTranslations, useLocale } from "next-intl";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  const t = useTranslations("footer");
  const locale = useLocale();

  function href(path: string) {
    return `/${locale}${path}`;
  }

  return (
    <footer className="site-footer" id="kontakt">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Image src="/assets/images/logo/mia-retail-solutions-vectorized-clean.svg" alt="MIA Retail Solutions" className="footer-logo" width={160} height={40} />
            <p>{t("tagline")}</p>
          </div>
          <div className="footer-nav">
            <h5>{t("rjesenja")}</h5>
            <ul>
              <li><Link href={href("/rjesenja/supermarketi")}>Supermarketi & Maloprodaja</Link></li>
              <li><Link href={href("/rjesenja/mesnice-ribarnice")}>Mesnice & Ribarnice</Link></li>
              <li><Link href={href("/rjesenja/horeca")}>HoReCa & Ugostiteljstvo</Link></li>
              <li><Link href={href("/rjesenja/pekare")}>Pekare & Poslastičarnice</Link></li>
              <li><Link href={href("/rjesenja/apoteke-drogerije")}>Apoteke & Drogerije</Link></li>
            </ul>
          </div>
          <div className="footer-nav">
            <h5>{t("kompanija")}</h5>
            <ul>
              <li><Link href={href("/o-nama")}>{t("oNama")}</Link></li>
              <li><Link href={href("/realizacije")}>{t("realizacije")}</Link></li>
              <li><Link href={href("/dizajn-enterijera")}>{t("dizajnEnterijera")}</Link></li>
              <li><Link href={href("/blog")}>{t("blog")}</Link></li>
              <li><Link href={href("/kontakt")}>{t("kontakt")}</Link></li>
            </ul>
          </div>
          <div className="footer-contact">
            <h5>{t("kontakt")}</h5>
            <p>Cetinjski put bb<br />81000 Podgorica, {locale === "en" ? "Montenegro" : "Crna Gora"}</p>
            <p><a href="tel:+38267038777">+382 67 038 777</a></p>
            <p><a href="mailto:info@miaretailsolutions.com">info@miaretailsolutions.com</a></p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} MIA Retail Solutions. {t("copyright")}</p>
        </div>
      </div>
    </footer>
  );
}
