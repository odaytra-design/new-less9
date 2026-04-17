"use client";

import { useState } from "react";

export default function AppShell() {
  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);
  const [copy, setCopy] = useState(null);
  const [error, setError] = useState("");

  async function generateCopy() {
    if (!idea.trim()) {
      setError("اكتب فكرة أولًا");
      return;
    }

    setLoading(true);
    setError("");
    setCopy(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "صار خطأ");
      setCopy(data);
    } catch (err) {
      setError(err.message || "صار خطأ");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={styles.page}>
      <div style={styles.bgGlow} />
      <div style={styles.shell}>
        <aside style={styles.sidebar}>
          <div style={styles.logo}>🔥 LandingRodi</div>
          <div style={styles.sideCard}>
            <div style={styles.sideTitle}>Workflow</div>
            <div style={styles.step}>1. اكتب الفكرة</div>
            <div style={styles.step}>2. Generate Copy</div>
            <div style={styles.step}>3. راجع النص</div>
            <div style={styles.step}>4. حوّله لاحقًا لصفحة كاملة</div>
          </div>
          <div style={styles.sideMuted}>
            نسخة نظيفة للنشر على Vercel، مع OpenAI مباشر أو fallback إذا المفتاح غير موجود.
          </div>
        </aside>

        <section style={styles.content}>
          <div style={styles.hero}>
            <div style={styles.badge}>AI SaaS Landing Builder</div>
            <h1 style={styles.h1}>ابنِ النص التسويقي أولًا، وبعدها الصفحة</h1>
            <p style={styles.p}>
              اكتب فكرة المنتج أو الخدمة، وخلي النظام يولد لك headline وsubheadline
              وbenefits وCTA بشكل مرتب.
            </p>
          </div>

          <div style={styles.card}>
            <label style={styles.label}>فكرة الصفحة</label>
            <textarea
              style={styles.textarea}
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="مثال: منصة ذكاء صناعي تصمم صفحات هبوط للعيادات والشركات"
            />
            <div style={styles.actions}>
              <button style={styles.button} onClick={generateCopy} disabled={loading}>
                {loading ? "جاري التوليد..." : "Generate Copy"}
              </button>
            </div>
            {error ? <div style={styles.error}>{error}</div> : null}
          </div>

          <div style={styles.grid}>
            <div style={styles.outputCard}>
              <div style={styles.cardTitle}>Generated Copy</div>
              {!copy ? (
                <div style={styles.placeholder}>هنا سيظهر النص المولد...</div>
              ) : (
                <div style={styles.copyWrap}>
                  <div style={styles.copyBlock}>
                    <div style={styles.copyLabel}>Headline</div>
                    <div style={styles.copyText}>{copy.headline}</div>
                  </div>
                  <div style={styles.copyBlock}>
                    <div style={styles.copyLabel}>Subheadline</div>
                    <div style={styles.copyText}>{copy.subheadline}</div>
                  </div>
                  <div style={styles.copyBlock}>
                    <div style={styles.copyLabel}>Benefits</div>
                    <ul style={styles.ul}>
                      {copy.benefits.map((item, i) => (
                        <li key={i} style={styles.li}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div style={styles.copyBlock}>
                    <div style={styles.copyLabel}>CTA</div>
                    <div style={styles.copyText}>{copy.cta}</div>
                  </div>
                  <div style={styles.modeNote}>Mode: <strong>{copy.mode}</strong></div>
                </div>
              )}
            </div>

            <div style={styles.previewCard}>
              <div style={styles.cardTitle}>Quick Preview</div>
              {!copy ? (
                <div style={styles.placeholder}>بعد التوليد سيظهر preview مبسط هنا...</div>
              ) : (
                <div style={styles.previewBox}>
                  <div style={styles.previewBadge}>Preview</div>
                  <h2 style={styles.previewHeadline}>{copy.headline}</h2>
                  <p style={styles.previewSub}>{copy.subheadline}</p>
                  <div style={styles.previewBenefits}>
                    {copy.benefits.map((item, i) => (
                      <div key={i} style={styles.previewBenefit}>✓ {item}</div>
                    ))}
                  </div>
                  <button style={styles.previewButton}>{copy.cta}</button>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#081120", color: "#fff", position: "relative", overflow: "hidden", fontFamily: "Arial, sans-serif" },
  bgGlow: { position: "absolute", inset: 0, background: "radial-gradient(circle at top left, rgba(79,70,229,0.30), transparent 30%), radial-gradient(circle at bottom right, rgba(6,182,212,0.25), transparent 30%)", pointerEvents: "none" },
  shell: { position: "relative", zIndex: 1, display: "grid", gridTemplateColumns: "290px 1fr", minHeight: "100vh" },
  sidebar: { borderRight: "1px solid rgba(255,255,255,0.08)", background: "rgba(8,17,32,0.7)", padding: 28 },
  logo: { fontSize: 28, fontWeight: 800, marginBottom: 28 },
  sideCard: { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 18, padding: 18 },
  sideTitle: { fontWeight: 700, marginBottom: 12, color: "#a5b4fc" },
  step: { marginBottom: 10, color: "#dbeafe" },
  sideMuted: { marginTop: 18, color: "#94a3b8", lineHeight: 1.7, fontSize: 14 },
  content: { padding: 36 },
  hero: { marginBottom: 24 },
  badge: { display: "inline-block", padding: "8px 12px", background: "rgba(99,102,241,0.16)", border: "1px solid rgba(129,140,248,0.35)", borderRadius: 999, color: "#c7d2fe", marginBottom: 16, fontSize: 13, fontWeight: 700 },
  h1: { fontSize: 42, margin: "0 0 12px" },
  p: { color: "#cbd5e1", maxWidth: 760, lineHeight: 1.8, fontSize: 17 },
  card: { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 24, padding: 22, marginBottom: 22 },
  label: { display: "block", marginBottom: 10, color: "#e2e8f0", fontWeight: 700 },
  textarea: { width: "100%", minHeight: 140, borderRadius: 18, border: "1px solid rgba(255,255,255,0.12)", background: "rgba(15,23,42,0.8)", color: "#fff", padding: 18, fontSize: 16, outline: "none", resize: "vertical" },
  actions: { marginTop: 14, display: "flex", gap: 12 },
  button: { background: "linear-gradient(90deg, #4f46e5, #06b6d4)", color: "#fff", border: 0, borderRadius: 14, padding: "14px 22px", fontWeight: 700, cursor: "pointer" },
  error: { marginTop: 12, color: "#fca5a5" },
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 },
  outputCard: { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 24, padding: 22 },
  previewCard: { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 24, padding: 22 },
  cardTitle: { fontSize: 22, fontWeight: 800, marginBottom: 16 },
  placeholder: { color: "#94a3b8", minHeight: 200, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" },
  copyWrap: { display: "grid", gap: 14 },
  copyBlock: { background: "rgba(15,23,42,0.75)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 18, padding: 16 },
  copyLabel: { color: "#a5b4fc", fontWeight: 700, marginBottom: 8 },
  copyText: { color: "#e2e8f0", lineHeight: 1.8 },
  ul: { margin: 0, paddingInlineStart: 18, lineHeight: 1.9, color: "#e2e8f0" },
  li: { marginBottom: 6 },
  modeNote: { color: "#94a3b8", fontSize: 13 },
  previewBox: { background: "linear-gradient(180deg, rgba(79,70,229,0.15), rgba(6,182,212,0.12))", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 24, padding: 24, minHeight: 320 },
  previewBadge: { color: "#c7d2fe", fontWeight: 700, marginBottom: 12 },
  previewHeadline: { fontSize: 30, margin: "0 0 12px" },
  previewSub: { color: "#dbeafe", lineHeight: 1.8, marginBottom: 18 },
  previewBenefits: { display: "grid", gap: 10, marginBottom: 18 },
  previewBenefit: { color: "#e2e8f0" },
  previewButton: { background: "#fff", color: "#0f172a", border: 0, borderRadius: 14, padding: "14px 20px", fontWeight: 800, cursor: "pointer" }
};
