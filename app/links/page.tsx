import type { Metadata } from "next";
import { socials, type Social } from "@/data/socials";
import { courses } from "@/data/courses";

export const metadata: Metadata = {
  title: "Robin Devkota | Follow me",
  description: "A free trading course, and Robin Devkota on Instagram, Facebook, YouTube and TikTok.",
  openGraph: {
    title: "Robin Devkota | Follow me",
    description: "Instagram · Facebook · YouTube · TikTok",
    type: "website",
  },
};

const OS = {
  bg: "#0a0a0f",
  window: "#111118",
  windowBorder: "rgba(255,255,255,0.10)",
  titlebar: "#18181f",
  accent: "#6366f1",
  green: "#22c55e",
  text: "#f1f5f9",
  textMuted: "#cbd5e1",
  textDim: "#64748b",
};

function Icon({ id }: { id: Social["id"] }) {
  if (id === "youtube")
    return (
      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden>
        <rect x="1.5" y="5" width="21" height="14" rx="4" fill="#ff0033" />
        <path d="M10 9l5.5 3-5.5 3z" fill="#fff" />
      </svg>
    );
  if (id === "facebook")
    return (
      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden>
        <circle cx="12" cy="12" r="11" fill="#1877f2" />
        <path
          d="M13.2 19.5v-6.1h2.1l.3-2.4h-2.4V9.5c0-.7.2-1.2 1.2-1.2h1.3V6.2c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.2-3.2 3.3V11H8.5v2.4h2.1v6.1z"
          fill="#fff"
        />
      </svg>
    );
  if (id === "tiktok")
    return (
      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden>
        <rect x="1" y="1" width="22" height="22" rx="6" fill="#000" stroke="rgba(255,255,255,0.25)" strokeWidth=".8" />
        <path
          d="M15.6 5.5c.4 1.5 1.5 2.6 3 2.8v2.3c-1.1 0-2.1-.3-3-.9v4.6a4.3 4.3 0 1 1-4.3-4.3h.4v2.4a1.9 1.9 0 1 0 1.5 1.9V5.5z"
          fill="#fff"
        />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden>
      <defs>
        <linearGradient id="ig" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#feda75" />
          <stop offset=".35" stopColor="#fa7e1e" />
          <stop offset=".6" stopColor="#d62976" />
          <stop offset="1" stopColor="#4f5bd5" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="22" height="22" rx="6" fill="url(#ig)" />
      <rect x="5.5" y="5.5" width="13" height="13" rx="4" fill="none" stroke="#fff" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3.1" fill="none" stroke="#fff" strokeWidth="1.8" />
      <circle cx="16.1" cy="7.9" r="1" fill="#fff" />
    </svg>
  );
}

export default function LinksPage() {
  return (
    <main
      style={{
        minHeight: "100dvh",
        background: `radial-gradient(ellipse at top, rgba(99,102,241,0.18), transparent 60%), ${OS.bg}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "32px 16px",
        fontFamily: "var(--font-jetbrains-mono), monospace",
        color: OS.text,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 420,
          background: OS.window,
          border: `1px solid ${OS.windowBorder}`,
          borderRadius: 12,
          overflow: "hidden",
          boxShadow: "0 20px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(99,102,241,0.15)",
        }}
      >
        {/* title bar */}
        <div
          style={{
            background: OS.titlebar,
            padding: "10px 14px",
            display: "flex",
            alignItems: "center",
            gap: 8,
            borderBottom: `1px solid ${OS.windowBorder}`,
          }}
        >
          <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#ef4444" }} />
          <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#f59e0b" }} />
          <span style={{ width: 11, height: 11, borderRadius: "50%", background: OS.green }} />
          <span style={{ marginLeft: 8, fontSize: 12, color: OS.textDim }}>socials.sh</span>
        </div>

        <div style={{ padding: "26px 22px 22px" }}>
          <div style={{ fontSize: 12, color: OS.green, marginBottom: 6 }}>
            robin@robinos:~$ ./socials.sh
          </div>
          <h1
            style={{
              fontFamily: "var(--font-inter), sans-serif",
              fontSize: 26,
              fontWeight: 800,
              margin: "4px 0 6px",
            }}
          >
            Robin Devkota
          </h1>
          <p style={{ fontSize: 13, color: OS.textMuted, margin: "0 0 22px", lineHeight: 1.5 }}>
            Tap one to follow me there.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {socials.map(s => (
              <a
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "14px 16px",
                  borderRadius: 10,
                  border: `1px solid ${OS.windowBorder}`,
                  borderLeft: `3px solid ${s.color}`,
                  background: "rgba(255,255,255,0.03)",
                  color: OS.text,
                  textDecoration: "none",
                }}
              >
                <Icon id={s.id} />
                <span style={{ display: "flex", flexDirection: "column", flex: 1, minWidth: 0 }}>
                  <span style={{ fontSize: 15, fontWeight: 700, fontFamily: "var(--font-inter), sans-serif" }}>
                    {s.name}
                  </span>
                  <span style={{ fontSize: 12, color: OS.textDim, overflow: "hidden", textOverflow: "ellipsis" }}>
                    {s.handle}
                  </span>
                </span>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    padding: "6px 12px",
                    borderRadius: 6,
                    background: OS.accent,
                    color: "#fff",
                    whiteSpace: "nowrap",
                  }}
                >
                  {s.cta} ↗
                </span>
              </a>
            ))}
          </div>

          <div style={{ fontSize: 12, color: OS.green, margin: "26px 0 10px" }}>
            robin@robinos:~$ ls ./free-course
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {courses.map(c => (
              <a
                key={c.url}
                href={c.url}
                className="social-link"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "14px 16px",
                  borderRadius: 10,
                  border: `1px solid ${OS.windowBorder}`,
                  borderLeft: `3px solid ${OS.green}`,
                  background: "rgba(255,255,255,0.03)",
                  color: OS.text,
                  textDecoration: "none",
                }}
              >
                <span aria-hidden style={{ fontSize: 22, width: 26, textAlign: "center" }}>📈</span>
                <span style={{ display: "flex", flexDirection: "column", flex: 1, minWidth: 0 }}>
                  <span style={{ fontSize: 15, fontWeight: 700, fontFamily: "var(--font-inter), sans-serif" }}>
                    {c.title}
                  </span>
                  <span style={{ fontSize: 12, color: OS.textDim }}>{c.blurb}</span>
                </span>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    padding: "6px 12px",
                    borderRadius: 6,
                    background: OS.green,
                    color: "#05230f",
                    whiteSpace: "nowrap",
                  }}
                >
                  Free
                </span>
              </a>
            ))}
          </div>

          <a
            href="/"
            style={{
              display: "block",
              marginTop: 22,
              paddingTop: 14,
              borderTop: `1px solid ${OS.windowBorder}`,
              fontSize: 12,
              color: OS.textDim,
              textDecoration: "none",
              textAlign: "center",
            }}
          >
            ← robindevkota.com
          </a>
        </div>
      </div>
    </main>
  );
}
