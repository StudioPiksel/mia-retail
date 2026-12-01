"use client";
import { useEffect, useState } from "react";
import ImageUpload from "@/components/admin/ImageUpload";
import BlogEditor from "@/components/admin/BlogEditor";
import { useRouter, useParams } from "next/navigation";

export default function EditBlogPost() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [form, setForm] = useState({
    title: "", slug: "", excerpt: "", content: "",
    titleEn: "", excerptEn: "", contentEn: "",
    titleSq: "", excerptSq: "", contentSq: "",
    category: "Vodiči", thumbnail: "", published: false,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState<"me" | "en" | "sq">("me");

  useEffect(() => {
    fetch(`/api/blog/${id}`)
      .then((r) => r.json())
      .then((data) => {
        setForm(f => ({
          ...f,
          title: data.title || "", slug: data.slug || "", excerpt: data.excerpt || "", content: data.content || "",
          titleEn: data.titleEn || "", excerptEn: data.excerptEn || "", contentEn: data.contentEn || "",
          titleSq: data.titleSq || "", excerptSq: data.excerptSq || "", contentSq: data.contentSq || "",
          category: data.category || "Vodiči", thumbnail: data.thumbnail || "", published: !!data.published,
        }));
        setLoading(false);
      });
  }, [id]);

  async function handleSave(published: boolean) {
    setSaving(true);
    await fetch(`/api/blog/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, published, publishedAt: published ? new Date() : null }),
    });
    router.push("/admin/blog");
  }

  if (loading) return <div style={{ padding: 40, color: "#6B7B8A" }}>Učitavanje...</div>;

  const lbl: React.CSSProperties = { display: "block", fontSize: 13, fontWeight: 500, color: "#374151", marginBottom: 6 };
  const inp: React.CSSProperties = {
    width: "100%", padding: "10px 14px", border: "1.5px solid #E2E8ED", borderRadius: 8,
    fontSize: 14, fontFamily: "'Satoshi', sans-serif", outline: "none",
    boxSizing: "border-box", color: "#111827", background: "#fff", display: "block",
  };

  return (
    <div style={{ maxWidth: 860 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: "#0B1D33", margin: 0 }}>Uredi blog post</h1>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={() => router.back()} style={{ padding: "10px 18px", border: "1.5px solid #E2E8ED", borderRadius: 8, background: "#fff", cursor: "pointer", fontSize: 14, fontFamily: "'Satoshi', sans-serif" }}>
            Odustani
          </button>
          <button onClick={() => handleSave(false)} disabled={saving} style={{ padding: "10px 18px", border: "none", borderRadius: 8, background: "#E6EEF2", color: "#0B1D33", cursor: "pointer", fontSize: 14, fontWeight: 600, fontFamily: "'Satoshi', sans-serif" }}>
            Sačuvaj draft
          </button>
          <button onClick={() => handleSave(true)} disabled={saving} style={{ padding: "10px 22px", border: "none", borderRadius: 8, background: "#0F766E", color: "#fff", cursor: "pointer", fontSize: 14, fontWeight: 600, fontFamily: "'Satoshi', sans-serif" }}>
            {saving ? "Čuvanje..." : "Objavi"}
          </button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 20 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #E2E8ED", padding: 24 }}>
            <div style={{ marginBottom: 16 }}>
              <label style={lbl}>Naslov *</label>
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
                style={{ ...inp, fontSize: 18, fontWeight: 600 }} />
            </div>
            <div>
              <label style={lbl}>Slug (URL)</label>
              <input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} style={inp} />
            </div>
          </div>

          {/* Language tabs */}
          <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #E2E8ED", padding: 24 }}>
            <div style={{ display: "flex", gap: 0, marginBottom: 20, borderBottom: "1px solid #E2E8ED" }}>
              {(["me", "en", "sq"] as const).map((t) => (
                <button key={t} onClick={() => setTab(t)} style={{
                  padding: "8px 18px", border: "none", background: "none", cursor: "pointer",
                  fontSize: 13, fontWeight: 600, fontFamily: "'Satoshi', sans-serif",
                  color: tab === t ? "#0F766E" : "#6B7B8A",
                  borderBottom: tab === t ? "2px solid #0F766E" : "2px solid transparent",
                  marginBottom: -1,
                }}>
                  {t === "me" ? "MNE" : t === "en" ? "ENG" : "SHQ"}
                </button>
              ))}
            </div>

            {tab === "me" && (
              <>
                <div style={{ marginBottom: 16 }}>
                  <label style={lbl}>Kratak opis (excerpt)</label>
                  <textarea value={form.excerpt || ""} onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                    rows={3} style={{ ...inp, resize: "vertical" }} />
                </div>
                <div>
                  <label style={{ ...lbl, marginBottom: 10 }}>Sadržaj</label>
                  <BlogEditor value={form.content} onChange={v => setForm({ ...form, content: v })} />
                </div>
              </>
            )}
            {tab === "en" && (
              <>
                <div style={{ marginBottom: 16 }}>
                  <label style={lbl}>Title (English)</label>
                  <input value={form.titleEn} onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
                    style={{ ...inp, fontSize: 18, fontWeight: 600 }} placeholder="English title..." />
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label style={lbl}>Excerpt (English)</label>
                  <textarea value={form.excerptEn} onChange={(e) => setForm({ ...form, excerptEn: e.target.value })}
                    rows={3} style={{ ...inp, resize: "vertical" }} placeholder="Short description in English..." />
                </div>
                <div>
                  <label style={{ ...lbl, marginBottom: 10 }}>Content (English)</label>
                  <BlogEditor value={form.contentEn} onChange={v => setForm({ ...form, contentEn: v })} />
                </div>
              </>
            )}
            {tab === "sq" && (
              <>
                <div style={{ marginBottom: 16 }}>
                  <label style={lbl}>Titulli (Shqip)</label>
                  <input value={form.titleSq} onChange={(e) => setForm({ ...form, titleSq: e.target.value })}
                    style={{ ...inp, fontSize: 18, fontWeight: 600 }} placeholder="Titulli shqip..." />
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label style={lbl}>Përshkrimi i shkurtër (Shqip)</label>
                  <textarea value={form.excerptSq} onChange={(e) => setForm({ ...form, excerptSq: e.target.value })}
                    rows={3} style={{ ...inp, resize: "vertical" }} placeholder="Përshkrimi i shkurtër shqip..." />
                </div>
                <div>
                  <label style={{ ...lbl, marginBottom: 10 }}>Përmbajtja (Shqip)</label>
                  <BlogEditor value={form.contentSq} onChange={v => setForm({ ...form, contentSq: v })} />
                </div>
              </>
            )}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #E2E8ED", padding: 20 }}>
            <strong style={{ fontSize: 13, color: "#0B1D33", display: "block", marginBottom: 16 }}>Status</strong>
            <div style={{
              padding: "10px 14px", borderRadius: 8, fontSize: 14, fontWeight: 500,
              background: form.published ? "#DCFCE7" : "#F1F5F7",
              color: form.published ? "#16A34A" : "#6B7B8A"
            }}>
              {form.published ? "✓ Objavljeno" : "○ Draft"}
            </div>
          </div>

          <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #E2E8ED", padding: 20 }}>
            <strong style={{ fontSize: 13, color: "#0B1D33", display: "block", marginBottom: 16 }}>Kategorija</strong>
            {["Vodiči", "Analize", "Trendovi"].map((cat) => (
              <label key={cat} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10, cursor: "pointer" }}>
                <input type="radio" name="cat" checked={form.category === cat} onChange={() => setForm({ ...form, category: cat })} />
                <span style={{ fontSize: 14, color: "#374151" }}>{cat}</span>
              </label>
            ))}
          </div>

          <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #E2E8ED", padding: 20 }}>
            <ImageUpload label="Thumbnail slika" value={form.thumbnail || ""} onChange={v => setForm({ ...form, thumbnail: v })} maxWidthPx={1200} qualityWebp={0.85} />
          </div>
        </div>
      </div>
    </div>
  );
}
