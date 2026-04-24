"use client";
import { useEffect, useState } from "react";

const sections = [
  { id: "vigil",     label: "Vigil"   },
  { id: "arsenal",   label: "Arsenal" },
  { id: "batmobile", label: "Machine" },
  { id: "intel",     label: "Intel"   },
  { id: "descent",   label: "Descent" },
];

export default function Nav() {
  const [progress, setProgress] = useState(0);
  const [active,   setActive]   = useState("vigil");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? window.scrollY / h : 0);
      setScrolled(window.scrollY > 60);

      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight / 2 && rect.bottom > window.innerHeight / 2) {
          setActive(s.id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      {/* ── Progress bar ──────────────────────────────────────────── */}
      <div style={{
        position: "fixed", top: 0, left: 0, zIndex: 2000,
        height: "2px",
        width: `${progress * 100}%`,
        background: "linear-gradient(90deg, #c0392b, #e67e22, #c0392b)",
        backgroundSize: "200% 100%",
        animation: "shimmer 2s linear infinite",
        transition: "width 0.1s linear",
        boxShadow: "0 0 12px rgba(192,57,43,0.7)",
      }} />

      {/* ── Nav bar ───────────────────────────────────────────────── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        padding: "1.4rem 3rem",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        background: scrolled
          ? "rgba(0,0,0,0.78)"
          : "linear-gradient(rgba(0,0,0,0.55), transparent)",
        backdropFilter: scrolled ? "blur(14px) saturate(1.3)" : "blur(0px)",
        borderBottom: scrolled ? "1px solid rgba(192,57,43,0.1)" : "1px solid transparent",
        transition: "background 0.5s ease, backdrop-filter 0.5s ease, border-color 0.5s ease",
      }}>
        {/* Logo / wordmark */}
        <div style={{
          fontFamily: "'Cinzel', serif",
          fontSize: "0.6rem",
          letterSpacing: "0.6em",
          color: scrolled ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.35)",
          transition: "color 0.4s",
        }}>
          GOTHAM CITY — YEAR TWO
        </div>

        {/* Nav links */}
        <ul style={{ display: "flex", gap: "2.5rem", listStyle: "none", alignItems: "center" }}>
          {sections.map(s => {
            const isActive = active === s.id;
            return (
              <li key={s.id} style={{ position: "relative" }}>
                <button
                  onClick={() => scrollTo(s.id)}
                  style={{
                    background: "none", border: "none", cursor: "crosshair",
                    fontFamily: "'Rajdhani', sans-serif",
                    fontSize: "0.62rem",
                    letterSpacing: "0.35em",
                    textTransform: "uppercase",
                    color: isActive ? "#fff" : "rgba(255,255,255,0.3)",
                    padding: "0.2rem 0",
                    transition: "color 0.3s ease",
                  }}
                >
                  {s.label}
                </button>
                {/* Animated active underline */}
                <div style={{
                  position: "absolute", bottom: -4, left: 0,
                  height: "1px",
                  width: isActive ? "100%" : "0%",
                  background: "linear-gradient(90deg, #c0392b, #e67e22)",
                  boxShadow: "0 0 6px #c0392b",
                  transition: "width 0.4s cubic-bezier(0.16,1,0.3,1)",
                }} />
              </li>
            );
          })}
        </ul>
      </nav>

      {/* ── Side section dots ─────────────────────────────────────── */}
      <div style={{
        position: "fixed", right: "2rem", top: "50%",
        transform: "translateY(-50%)",
        zIndex: 1000,
        display: "flex", flexDirection: "column",
        gap: "1rem", alignItems: "center",
      }}>
        {sections.map((s, i) => {
          const isActive = active === s.id;
          return (
            <div key={s.id} style={{ position: "relative", display: "flex", alignItems: "center", gap: "0.6rem" }}>
              {/* Section label (appears on active) */}
              <span style={{
                position: "absolute", right: "100%", marginRight: "0.8rem",
                fontFamily: "'Rajdhani', sans-serif",
                fontSize: "0.48rem", letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "#c0392b",
                whiteSpace: "nowrap",
                opacity: isActive ? 1 : 0,
                transform: isActive ? "translateX(0)" : "translateX(6px)",
                transition: "opacity 0.35s ease, transform 0.35s ease",
                pointerEvents: "none",
              }}>
                {String(i + 1).padStart(2, "0")}
              </span>

              <button
                onClick={() => scrollTo(s.id)}
                title={s.label}
                style={{
                  width: isActive ? "22px" : "4px",
                  height: "4px",
                  borderRadius: "2px",
                  background: isActive
                    ? "linear-gradient(90deg, #c0392b, #e67e22)"
                    : "rgba(255,255,255,0.18)",
                  border: "none",
                  cursor: "crosshair",
                  transition: "width 0.4s cubic-bezier(0.16,1,0.3,1), background 0.4s ease, box-shadow 0.4s",
                  boxShadow: isActive ? "0 0 10px rgba(192,57,43,0.8)" : "none",
                }}
              />
            </div>
          );
        })}
      </div>
    </>
  );
}
