"use client";
import { useEffect, useRef, useState } from "react";

/* ── Reveal hook ─────────────────────────────────────────────────── */
function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

/* ── Reveal variants ─────────────────────────────────────────────── */
type RevealDir = "up" | "left" | "right" | "blur";

function Reveal({
  children, delay = 0, dir = "up", style = {},
}: {
  children: React.ReactNode;
  delay?: number;
  dir?: RevealDir;
  style?: React.CSSProperties;
}) {
  const { ref, visible } = useReveal();

  const hidden: Record<RevealDir, React.CSSProperties> = {
    up:    { opacity: 0, transform: "translateY(38px) scale(0.97)", filter: "blur(2px)" },
    left:  { opacity: 0, transform: "translateX(-44px) skewX(4deg)" },
    right: { opacity: 0, transform: "translateX(44px) skewX(-4deg)" },
    blur:  { opacity: 0, filter: "blur(14px)", transform: "scale(1.05)" },
  };
  const shown: React.CSSProperties = { opacity: 1, transform: "none", filter: "none" };

  return (
    <div
      ref={ref}
      style={{
        ...(visible ? shown : hidden[dir]),
        transition: `opacity 0.95s cubic-bezier(0.16,1,0.3,1) ${delay}ms,
                     transform 0.95s cubic-bezier(0.16,1,0.3,1) ${delay}ms,
                     filter 0.9s ease ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ── Shared tokens ───────────────────────────────────────────────── */
const tag: React.CSSProperties = {
  fontSize: "0.58rem", letterSpacing: "0.45em", textTransform: "uppercase",
  color: "#c0392b", display: "flex", alignItems: "center", gap: "0.8rem",
  marginBottom: "1.2rem",
};
const num: React.CSSProperties = {
  fontSize: "0.52rem", letterSpacing: "0.3em", color: "#5a5a68", marginBottom: "0.4rem",
};
const rule = (color = "#c0392b") => ({
  display: "inline-block", width: "28px", height: "1px",
  background: color,
  animation: "lineFlicker 6s ease infinite",
} as React.CSSProperties);

/* ── Horizontal accent line ─────────────────────────────────────── */
function AccentLine({ color = "#c0392b", width = 60 }: { color?: string; width?: number }) {
  const { ref, visible } = useReveal();
  return (
    <div ref={ref} style={{
      width: `${width}px`, height: "1px",
      background: color,
      transformOrigin: "left center",
      transform: visible ? "scaleX(1)" : "scaleX(0)",
      transition: "transform 1s cubic-bezier(0.16,1,0.3,1) 400ms",
      boxShadow: `0 0 8px ${color}`,
    }} />
  );
}

/* ══════════════════════════════════════════════════════════════════
   01 — VIGIL
══════════════════════════════════════════════════════════════════ */
export function VigilOverlay() {
  return (
    <div style={{
      position: "absolute", inset: 0,
      display: "flex", alignItems: "center",
      padding: "0 8rem",
    }}>
      <div style={{ maxWidth: 700 }}>
        <Reveal dir="left"><div style={num}>01 / 05</div></Reveal>

        <Reveal dir="left" delay={80}>
          <div style={tag}><span style={rule()} />The Vigil</div>
        </Reveal>

        <Reveal dir="blur" delay={180}>
          <h1 style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(3.5rem,9vw,8rem)",
            fontWeight: 900, lineHeight: 0.88,
            letterSpacing: "-0.02em",
            color: "#f4f4f4",
            textShadow: "0 0 80px rgba(192,57,43,0.3), 0 0 160px rgba(192,57,43,0.12)",
          }}>
            I AM<br/>
            <span style={{
              color: "#c0392b",
              fontSize: "0.48em",
              letterSpacing: "0.28em",
              fontWeight: 400,
              textShadow: "0 0 40px rgba(192,57,43,0.6)",
              animation: "glowPulse 2.8s ease-in-out infinite",
              display: "inline-block",
            }}>
              THE DARKNESS
            </span>
          </h1>
        </Reveal>

        <Reveal dir="up" delay={340}>
          <p style={{
            marginTop: "2rem", fontSize: "0.88rem", lineHeight: 2.1,
            color: "#5a5a68", letterSpacing: "0.06em", maxWidth: 440,
          }}>
            He does not sleep. He does not rest. While Gotham breathes,&nbsp;
            he watches — a shadow cast by no light, heard only in the silence before fear arrives.
          </p>
        </Reveal>

        <Reveal dir="up" delay={500}>
          <div style={{ marginTop: "3rem", display: "flex", alignItems: "center", gap: "1.5rem" }}>
            <AccentLine width={60} />
            <span style={{
              fontSize: "0.55rem", letterSpacing: "0.4em", color: "#c0392b",
              animation: "hudBlink 3s ease infinite",
            }}>
              SCROLL TO DESCEND
            </span>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   02 — ARSENAL
══════════════════════════════════════════════════════════════════ */
export function ArsenalOverlay() {
  const specs = [
    { label: "Cowl",         value: "Kevlar Titanium" },
    { label: "Suit Weight",  value: "25 kg" },
    { label: "Armour Grade", value: "Level IV" },
    { label: "Cape Span",    value: "2.8 m" },
    { label: "Batarangs",    value: "∞" },
    { label: "Grapple Range",value: "300 m" },
  ];

  return (
    <div style={{
      position: "absolute", inset: 0,
      display: "flex", alignItems: "center",
      padding: "0 8rem",
    }}>
      <div style={{ maxWidth: 560 }}>
        <Reveal dir="left"><div style={num}>02 / 05</div></Reveal>
        <Reveal dir="left" delay={80}><div style={tag}><span style={rule()} />The Arsenal</div></Reveal>

        <Reveal dir="blur" delay={180}>
          <h2 style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(2.2rem,5.5vw,5rem)",
            fontWeight: 900, lineHeight: 0.9,
            color: "#f4f4f4",
            textShadow: "0 0 60px rgba(192,57,43,0.2)",
          }}>
            Forged in<br/>darkness.
          </h2>
        </Reveal>

        <Reveal dir="up" delay={340}>
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr",
            gap: "1px", marginTop: "2.5rem",
            border: "1px solid rgba(192,57,43,0.15)",
            background: "rgba(192,57,43,0.06)",
          }}>
            {specs.map((s, i) => (
              <div key={i} style={{
                padding: "1rem 1.2rem",
                borderBottom: "1px solid rgba(192,57,43,0.08)",
                borderRight: i % 2 === 0 ? "1px solid rgba(192,57,43,0.08)" : "none",
                position: "relative", overflow: "hidden",
                background: "rgba(0,0,0,0.5)",
                transition: "background 0.3s",
              }}>
                <div style={{ fontSize: "0.5rem", letterSpacing: "0.35em", color: "#5a5a68", textTransform: "uppercase" }}>
                  {s.label}
                </div>
                <div style={{
                  fontSize: "1rem", fontWeight: 700, color: "#f4f4f4",
                  marginTop: "0.25rem", letterSpacing: "0.04em",
                  fontFamily: "'Cinzel', serif",
                }}>
                  {s.value}
                </div>
                {/* left accent bar */}
                <div style={{
                  position: "absolute", left: 0, top: 0,
                  width: "2px", height: "100%",
                  background: "linear-gradient(#c0392b, transparent)",
                  opacity: 0.7,
                  animation: "lineFlicker 5s ease infinite",
                }} />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   03 — BATMOBILE
══════════════════════════════════════════════════════════════════ */
export function BatmobileOverlay() {
  const [speed, setSpeed] = useState(0);
  const { ref, visible }  = useReveal();

  useEffect(() => {
    if (!visible) return;
    let start: number | null = null;
    const dur = 1800;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p    = Math.min((ts - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 4);
      setSpeed(Math.floor(ease * 250));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [visible]);

  const stats = [
    { v: "0.8s",  l: "0–100 km/h" },
    { v: "6.5L",  l: "V8 Turbo"   },
    { v: "3,200", l: "Horsepower" },
    { v: "EMP",   l: "Override"   },
  ];

  return (
    <div style={{
      position: "absolute", inset: 0,
      display: "flex", alignItems: "center",
      padding: "0 8rem",
    }}>
      <div>
        <Reveal dir="left"><div style={num}>03 / 05</div></Reveal>
        <Reveal dir="left" delay={80}>
          <div style={{ ...tag, color: "#e67e22" }}>
            <span style={rule("#e67e22")} />The Machine
          </div>
        </Reveal>

        <Reveal dir="blur" delay={160}>
          <h2 style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(2rem,4.5vw,4rem)",
            fontWeight: 900, lineHeight: 0.9,
            color: "#f4f4f4", maxWidth: 400,
          }}>
            Built to<br/>be feared.
          </h2>
        </Reveal>

        {/* Speed counter */}
        <div ref={ref} style={{
          display: "flex", alignItems: "baseline",
          gap: "0.8rem", margin: "2rem 0",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 0.8s ease, transform 0.8s cubic-bezier(0.16,1,0.3,1)",
        }}>
          <span style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(5rem,14vw,11rem)",
            fontWeight: 900, lineHeight: 1,
            color: "#e67e22",
            textShadow: "0 0 60px rgba(230,126,34,0.45), 0 0 120px rgba(230,126,34,0.15)",
            display: "inline-block",
            animation: visible ? "counterUp 0.5s ease both" : "none",
          }}>
            {speed}
          </span>
          <span style={{
            fontSize: "0.85rem", letterSpacing: "0.3em",
            color: "#5a5a68", paddingBottom: "2rem",
          }}>
            km/h<br/>top speed
          </span>
        </div>

        <Reveal dir="up" delay={400}>
          <div style={{ display: "flex", gap: "3rem", flexWrap: "wrap" }}>
            {stats.map((s, i) => (
              <div key={i}>
                <div style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: "1.6rem", fontWeight: 700, color: "#f4f4f4",
                }}>
                  {s.v}
                </div>
                <div style={{
                  fontSize: "0.55rem", letterSpacing: "0.3em",
                  color: "#5a5a68", textTransform: "uppercase", marginTop: "0.2rem",
                }}>
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   04 — INTEL
══════════════════════════════════════════════════════════════════ */
export function IntelOverlay() {
  const [time, setTime] = useState("00:00:00");
  useEffect(() => {
    const tick = () => {
      const n = new Date();
      setTime([n.getHours(), n.getMinutes(), n.getSeconds()]
        .map(v => String(v).padStart(2, "0")).join(":"));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const targets = [
    { name: "Riddler Network — Cell Alpha",    status: "ACTIVE",    active: true  },
    { name: "Falcone Cartel — Docks",          status: "ACTIVE",    active: true  },
    { name: "GCPD Internal — 02 Officers",     status: "WATCH",     active: true  },
    { name: "Penguin — Iceberg Lounge",        status: "CONTAINED", active: false },
    { name: "Maroni Syndicate — East End",     status: "CLEAR",     active: false },
  ];
  const bars = [
    { label: "THREAT LEVEL", pct: 72 },
    { label: "COVERAGE",     pct: 89 },
    { label: "RESPONSE",     pct: 61 },
  ];

  return (
    <div style={{
      position: "absolute", inset: 0,
      display: "flex", alignItems: "center",
      padding: "0 8rem",
    }}>
      {/* HUD grid */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage:
          "linear-gradient(rgba(192,57,43,0.035) 1px,transparent 1px)," +
          "linear-gradient(90deg,rgba(192,57,43,0.035) 1px,transparent 1px)",
        backgroundSize: "60px 60px",
        pointerEvents: "none",
        animation: "glowPulse 4s ease infinite",
      }} />

      {/* Corner markers */}
      {[
        { top: "1.5rem",    left:  "1.5rem",  borderTop:    "1px solid #c0392b", borderLeft:   "1px solid #c0392b" },
        { top: "1.5rem",    right: "1.5rem",  borderTop:    "1px solid #c0392b", borderRight:  "1px solid #c0392b" },
        { bottom: "1.5rem", left:  "1.5rem",  borderBottom: "1px solid #c0392b", borderLeft:   "1px solid #c0392b" },
        { bottom: "1.5rem", right: "1.5rem",  borderBottom: "1px solid #c0392b", borderRight:  "1px solid #c0392b" },
      ].map((s, i) => (
        <div key={i} style={{
          position: "absolute", width: 28, height: 28,
          animation: "lineFlicker 6s ease infinite",
          ...s as React.CSSProperties,
        }} />
      ))}

      <div style={{ width: "100%" }}>
        <Reveal dir="left"><div style={num}>04 / 05</div></Reveal>
        <Reveal dir="left" delay={80}><div style={tag}><span style={rule()} />The Intel</div></Reveal>

        <Reveal dir="blur" delay={160}>
          <h2 style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(2rem,5vw,4.5rem)",
            fontWeight: 900, color: "#f4f4f4",
          }}>
            Always watching.
          </h2>
        </Reveal>

        <Reveal dir="up" delay={320}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr",
            gap: "1rem", marginTop: "2rem",
          }}>
            {/* Targets */}
            <div style={{
              border: "1px solid rgba(192,57,43,0.2)",
              background: "rgba(0,0,0,0.7)",
              backdropFilter: "blur(8px)",
              padding: "1.2rem",
            }}>
              <div style={{ fontSize: "0.52rem", letterSpacing: "0.4em", color: "#c0392b", marginBottom: "1rem", animation: "hudBlink 4s ease infinite" }}>
                [ ACTIVE TARGETS — SECTOR 7 ]
              </div>
              {targets.map((t, i) => (
                <div key={i} style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  padding: "0.5rem 0",
                  borderBottom: i < targets.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                }}>
                  <span style={{ fontSize: "0.72rem", letterSpacing: "0.06em", color: t.active ? "#e0e0e0" : "#5a5a68" }}>
                    {t.name}
                  </span>
                  <span style={{
                    fontSize: "0.48rem", letterSpacing: "0.25em",
                    padding: "0.15rem 0.5rem",
                    color: t.active ? "#c0392b" : "#5a5a68",
                    border: `1px solid ${t.active ? "rgba(192,57,43,0.35)" : "rgba(90,90,104,0.25)"}`,
                    animation: t.active ? "hudBlink 2.4s ease infinite" : "none",
                  }}>
                    {t.status}
                  </span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div style={{
              border: "1px solid rgba(192,57,43,0.2)",
              background: "rgba(0,0,0,0.7)",
              backdropFilter: "blur(8px)",
              padding: "1.2rem",
            }}>
              <div style={{ fontSize: "0.52rem", letterSpacing: "0.4em", color: "#c0392b", marginBottom: "1rem" }}>
                [ STATUS ]
              </div>
              <div style={{ fontFamily: "'Cinzel', serif", fontSize: "1.6rem", color: "#f4f4f4", letterSpacing: "0.05em" }}>
                {time}
              </div>
              <div style={{ fontSize: "0.5rem", letterSpacing: "0.25em", color: "#5a5a68", marginBottom: "1.5rem" }}>
                SYSTEM CLOCK
              </div>
              {bars.map((b, i) => (
                <div key={i} style={{ marginBottom: "0.8rem" }}>
                  <div style={{ fontSize: "0.48rem", letterSpacing: "0.3em", color: "#5a5a68", marginBottom: "0.3rem" }}>
                    {b.label}
                  </div>
                  <div style={{ height: "2px", background: "rgba(192,57,43,0.1)", position: "relative" }}>
                    <div style={{
                      height: "100%", width: `${b.pct}%`,
                      background: "linear-gradient(90deg, #c0392b, #e67e22)",
                      boxShadow: "0 0 6px #c0392b",
                      transition: "width 1.2s cubic-bezier(0.16,1,0.3,1) 500ms",
                    }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Coords */}
            <div style={{
              border: "1px solid rgba(192,57,43,0.2)",
              background: "rgba(0,0,0,0.7)",
              backdropFilter: "blur(8px)",
              padding: "1.2rem",
            }}>
              <div style={{ fontSize: "0.52rem", letterSpacing: "0.4em", color: "#c0392b", marginBottom: "1rem" }}>
                [ COORDINATES ]
              </div>
              <div style={{ fontFamily: "'Cinzel', serif", fontSize: "1.3rem", color: "#f4f4f4" }}>40.7128°</div>
              <div style={{ fontSize: "0.48rem", letterSpacing: "0.25em", color: "#5a5a68" }}>NORTH</div>
              <div style={{ fontFamily: "'Cinzel', serif", fontSize: "1.3rem", color: "#f4f4f4", marginTop: "1rem" }}>74.0060°</div>
              <div style={{ fontSize: "0.48rem", letterSpacing: "0.25em", color: "#5a5a68" }}>WEST</div>
              <div style={{ marginTop: "1.5rem", fontSize: "0.58rem", letterSpacing: "0.2em", color: "#c0392b", animation: "glowPulse 2s ease infinite" }}>
                ▲ BATCAVE — 2.3km
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   05 — DESCENT
══════════════════════════════════════════════════════════════════ */
export function DescentOverlay() {
  return (
    <div style={{
      position: "absolute", inset: 0,
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      textAlign: "center", padding: "4rem",
    }}>
      {/* Bat background */}
      <svg
        style={{
          position: "absolute", opacity: 0.05, width: "60vw", maxWidth: 700,
          animation: "batPulse 5s ease-in-out infinite",
        }}
        viewBox="0 0 200 80" fill="white"
      >
        <path d="M100 18C80 18 68 28 58 34 48 40 33 38 18 28c10 17 26 20 36 17-5 10-10 22-5 27 10-10 20-15 30-15 5 0 10 2 21 5 11-3 16-5 21-5 10 0 20 5 30 15 5-5 0-17-5-27 10 3 26 0 36-17-15 10-30 12-40 6-10-6-22-16-42-16Z"/>
      </svg>

      <div style={{ position: "relative" }}>
        <Reveal dir="blur">
          <p style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(0.7rem,1.5vw,1rem)",
            letterSpacing: "0.6em",
            color: "#5a5a68",
            marginBottom: "2rem",
            animation: "hudBlink 4s ease infinite",
          }}>
            END OF NIGHT
          </p>
        </Reveal>

        <Reveal dir="up" delay={150}>
          <h2 style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(3rem,12vw,9rem)",
            fontWeight: 900, lineHeight: 0.82,
            letterSpacing: "-0.03em",
            color: "#f4f4f4",
            textShadow: "0 0 80px rgba(192,57,43,0.2)",
          }}>
            FEAR<br/>
            <em style={{ fontStyle: "normal", color: "#c0392b", textShadow: "0 0 40px rgba(192,57,43,0.6)", animation: "glowPulse 2.4s ease-in-out infinite", display: "inline-block" }}>IS</em><br/>
            THE WEAPON.
          </h2>
        </Reveal>

        <Reveal dir="up" delay={300}>
          <div style={{
            width: "1px", height: "60px",
            background: "linear-gradient(transparent, #c0392b, transparent)",
            margin: "2.5rem auto",
            animation: "lineFlicker 5s ease infinite",
          }} />
        </Reveal>

        <Reveal dir="blur" delay={450}>
          <p style={{
            fontSize: "0.92rem", letterSpacing: "0.12em",
            color: "#5a5a68", lineHeight: 2.2,
            maxWidth: 480, margin: "0 auto",
          }}>
            <strong style={{ color: "#e0e0e0" }}>Criminals are a cowardly,</strong> superstitious lot.<br/>
            I must be a creature of the night.<br/>
            I must become a <strong style={{ color: "#e0e0e0" }}>bat.</strong>
          </p>
        </Reveal>

        <Reveal dir="up" delay={600}>
          <svg style={{ margin: "3rem auto 0", display: "block", opacity: 0.2, animation: "float 4s ease-in-out infinite" }}
            width="100" height="42" viewBox="0 0 200 80" fill="white">
            <path d="M100 18C80 18 68 28 58 34 48 40 33 38 18 28c10 17 26 20 36 17-5 10-10 22-5 27 10-10 20-15 30-15 5 0 10 2 21 5 11-3 16-5 21-5 10 0 20 5 30 15 5-5 0-17-5-27 10 3 26 0 36-17-15 10-30 12-40 6-10-6-22-16-42-16Z"/>
          </svg>
        </Reveal>
      </div>
    </div>
  );
}
