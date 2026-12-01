"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";

export default function HeroForm() {
  const t = useTranslations("heroForm");
  const [form, setForm] = useState({ name: "", company: "", email: "", objectType: "", area: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          company: form.company,
          email: form.email,
          subject: `Brza konsultacija — ${form.objectType || "Upit"}`,
          message: `Tip objekta: ${form.objectType || "—"}\nPovršina: ${form.area || "—"}`,
        }),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="hero-form-card" style={{ textAlign: "center", padding: "40px 28px" }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
        <h3 style={{ fontSize: 20, fontWeight: 700, color: "#0B1D33", marginBottom: 10 }}>{t("upitPoslan")}</h3>
        <p style={{ color: "#6B7B8A", fontSize: 14, lineHeight: 1.6, marginBottom: 20 }}>{t("potvrda")}</p>
        <button onClick={() => { setStatus("idle"); setForm({ name: "", company: "", email: "", objectType: "", area: "" }); }}
          style={{ padding: "10px 22px", background: "#0F766E", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, fontFamily: "'Satoshi', sans-serif" }}>
          {t("noviUpit")}
        </button>
      </div>
    );
  }

  return (
    <div className="hero-form-card">
      <div className="form-header">
        <h3>{t("title")}</h3>
        <p>{t("subtitle")}</p>
      </div>
      <form className="hero-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>{t("imeIPrezime")}</label>
          <input type="text" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        </div>
        <div className="form-group">
          <label>{t("nazovFirme")}</label>
          <input type="text" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} />
        </div>
        <div className="form-group">
          <label>{t("email")}</label>
          <input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        </div>
        <div className="form-group">
          <label>{t("tipObjekta")}</label>
          <select value={form.objectType} onChange={e => setForm({ ...form, objectType: e.target.value })}>
            <option value="">{t("izaberite")}</option>
            <option value="Supermarket / Maloprodaja">{t("supermarket")}</option>
            <option value="Mesnica / Ribarnica">{t("mesnica")}</option>
            <option value="HoReCa / Ugostiteljstvo">{t("horeca")}</option>
            <option value="Pekara / Poslastičarnica">{t("pekara")}</option>
            <option value="Apoteka / Drogerija">{t("apoteka")}</option>
            <option value="Ostalo">{t("ostalo")}</option>
          </select>
        </div>
        <div className="form-group">
          <label>{t("povrsina")}</label>
          <select value={form.area} onChange={e => setForm({ ...form, area: e.target.value })}>
            <option value="">{t("izaberite")}</option>
            <option value="Do 200 m²">{t("do200")}</option>
            <option value="200 — 500 m²">{t("200500")}</option>
            <option value="500 — 1.500 m²">{t("5001500")}</option>
            <option value="1.500 m² +">{t("1500plus")}</option>
          </select>
        </div>

        {status === "error" && (
          <p style={{ color: "#DC2626", fontSize: 12, margin: "4px 0", textAlign: "center" }}>
            {t("greska")}
          </p>
        )}

        <button type="submit" className="btn-primary btn-full" disabled={status === "sending"}>
          {status === "sending" ? t("slanje") : t("posalji")}
        </button>
        <p className="form-note">{t("nota")}</p>
      </form>
    </div>
  );
}
