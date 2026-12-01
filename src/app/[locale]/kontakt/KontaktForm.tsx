"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";

export default function KontaktForm() {
  const t = useTranslations("kontakt");
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", company: "", email: "", phone: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const inp: React.CSSProperties = {
    width: "100%", padding: "11px 14px", border: "1.5px solid #E2E8ED", borderRadius: 8,
    fontSize: 14, fontFamily: "'Satoshi', sans-serif", outline: "none", boxSizing: "border-box",
    color: "#111827", background: "#fff",
  };

  if (status === "success") {
    return (
      <div style={{ background: "#F0FDF4", border: "1.5px solid #BBF7D0", borderRadius: 16, padding: 40, textAlign: "center" }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
        <h3 style={{ fontSize: 22, fontWeight: 700, color: "#0B1D33", marginBottom: 10 }}>{t("posaljiUpit")}</h3>
        <p style={{ color: "#6B7B8A", fontSize: 15, lineHeight: 1.6 }}>{t("hvala")}</p>
        <button onClick={() => setStatus("idle")} style={{ marginTop: 20, padding: "10px 24px", background: "#0F766E", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 14, fontWeight: 600, fontFamily: "'Satoshi', sans-serif" }}>
          {t("posaljiUpit")}
        </button>
      </div>
    );
  }

  return (
    <div style={{ background: "#fff", borderRadius: 16, border: "1px solid var(--gray-200)", padding: 40, boxShadow: "0 8px 32px rgba(11,29,51,0.08)" }}>
      <h3 style={{ fontSize: 22, fontWeight: 700, color: "var(--navy)", marginBottom: 8 }}>{t("posaljiUpit")}</h3>
      <p style={{ color: "var(--gray-500)", fontSize: 14, marginBottom: 28 }}>{t("formDesc")}</p>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div>
            <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "#374151", marginBottom: 5 }}>{t("imeStar")}</label>
            <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required style={inp} />
          </div>
          <div>
            <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "#374151", marginBottom: 5 }}>{t("firma")}</label>
            <input value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} style={inp} />
          </div>
        </div>
        <div>
          <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "#374151", marginBottom: 5 }}>{t("emailStar")}</label>
          <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required style={inp} />
        </div>
        <div>
          <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "#374151", marginBottom: 5 }}>{t("telefon2")}</label>
          <input type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} style={inp} />
        </div>
        <div>
          <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "#374151", marginBottom: 5 }}>{t("predmetUpita")}</label>
          <select value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} style={{ ...inp, background: "#fff" }}>
            <option value="">{t("izaberite")}</option>
            <option>{t("ponudaOpreme")}</option>
            <option>{t("konsultacije")}</option>
            <option>{t("servis")}</option>
            <option>{t("infoProizvodima")}</option>
            <option>{t("ostalo")}</option>
          </select>
        </div>
        <div>
          <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "#374151", marginBottom: 5 }}>{t("poruka")}</label>
          <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} rows={5}
            placeholder={t("porukaPlaceholder")}
            style={{ ...inp, resize: "vertical", width: "100%", boxSizing: "border-box" }} />
        </div>

        {status === "error" && (
          <div style={{ padding: "10px 14px", background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 8, color: "#DC2626", fontSize: 13 }}>
            {t("greskaPoruka")}
          </div>
        )}

        <button type="submit" disabled={status === "sending"} style={{
          padding: "13px", background: status === "sending" ? "#9CA3AF" : "#0F766E", color: "#fff",
          border: "none", borderRadius: 8, fontSize: 15, fontWeight: 600,
          cursor: status === "sending" ? "not-allowed" : "pointer", fontFamily: "'Satoshi', sans-serif",
        }}>
          {status === "sending" ? "..." : t("posaljiUpit")}
        </button>
        <p style={{ fontSize: 12, color: "var(--gray-500)", textAlign: "center", margin: 0 }}>
          {t("nema")}
        </p>
      </form>
    </div>
  );
}
