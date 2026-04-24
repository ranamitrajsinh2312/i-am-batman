"use client";
import { useEffect, useRef, useState } from "react";

// Reusable reveal hook
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

function Reveal({ children, delay = 0, style = {} }: {
  children: React.ReactNode; delay?: number; style?: React.CSSProperties;
}) {
  const { ref, visible } = useReveal();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(32px)",
      transition: `opacity 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      ...style,
    }}>
      {children}
    </div>
  );
}

const tag: React.CSSProperties = {
  fontSize: "0.58rem", letterSpacing: "0.45em", textTransform: "uppercase",
  color: "#c0392b", display: "flex", alignItems: "center", gap: "0.8rem",
  marginBottom: "1.2rem",
};
const num: React.CSSProperties = {
  fontSize: "0.52rem", letterSpacing: "0.3em", color: "#5a5a68", marginBottom: "0.4rem",
};
const rule = { display: "inline-block", width: "28px", height: "1px", background: "#c0392b" };

// ── VIGIL ──
export function VigilOverlay() {
  return (
    <div style={{
      position: "absolute", inset: 0, display: "flex", alignItems: "center",
      padding: "0 8rem",
    }}>
      <div style={{ maxWidth: 700 }}>
        <Reveal><div style={num}>01 / 05</div></Reveal>
        <Reveal delay={100}><div style={tag}><span style={rule}/>The Vigil</div></Reveal>
        <Reveal delay={200}>
          <h1 style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(3.5rem,9vw,8rem)",
            fontWeight: 900, lineHeight: 0.88,
            letterSpacing: "-0.02em",
            color: "#f4f4f4",
            textShadow: "0 0 80px rgba(192,57,43,0.25)",
          }}>
            I AM<br/>
            <span style={{ color: "#c0392b", fontSize: "0.48em", letterSpacing: "0.28em", fontWeight: 400 }}>
              THE DARKNESS
            </span>
          </h1>
        </Reveal>
        <Reveal delay={350}>
          <p style={{
            marginTop: "2rem", fontSize: "0.88rem", lineHeight: 2,
            color: "#5a5a68", letterSpacing: "0.06em", maxWidth: 440,
          }}>
            He does not sleep. He does not rest. While Gotham breathes, 
            he watches — a shadow cast by no light, heard only in the silence before fear arrives.
          </p>
        </Reveal>
        <Reveal delay={500}>
          <div style={{ marginTop: "3rem", display: "flex", alignItems: "center", gap: "1.5rem" }}>
            <div style={{ width: "60px", height: "1px", background: "#c0392b" }}/>
            <span style={{ fontSize: "0.55rem", letterSpacing: "0.4em", color: "#c0392b" }}>
              SCROLL TO DESCEND
            </span>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

// ── ARSENAL ──
export function ArsenalOverlay() {
  const specs = [
    { label: "Cowl", value: "Kevlar Titanium" },
    { label: "Suit Weight", value: "25 kg" },
    { label: "Armour Grade", value: "Level IV" },
    { label: "Cape Span", value: "2.8 m" },
    { label: "Batarangs", value: "∞" },
    { label: "Grapple Range", value: "300 m" },
  ];
  return (
    <div style={{
      position: "absolute", inset: 0, display: "flex", alignItems: "center",
      padding: "0 8rem",
    }}>
      <div style={{ maxWidth: 560 }}>
        <Reveal><div style={num}>02 / 05</div></Reveal>
        <Reveal delay={100}><div style={tag}><span style={rule}/>The Arsenal</div></Reveal>
        <Reveal delay={200}>
          <h2 style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(2.2rem,5.5vw,5rem)",
            fontWeight: 900, lineHeight: 0.9,
            color: "#f4f4f4",
          }}>
            Forged in<br/>darkness.
          </h2>
        </Reveal>
        <Reveal delay={350}>
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr",
            gap: "1px", marginTop: "2.5rem",
            border: "1px solid rgba(192,57,43,0.12)",
          }}>
            {specs.map((s, i) => (
              <div key={i} style={{
                padding: "1rem 1.2rem",
                borderBottom: "1px solid rgba(192,57,43,0.08)",
                borderRight: i % 2 === 0 ? "1px solid rgba(192,57,43,0.08)" : "none",
                position: "relative", overflow: "hidden",
              }}>
                <div style={{ fontSize: "0.52rem", letterSpacing: "0.35em", color: "#5a5a68", textTransform: "uppercase" }}>{s.label}</div>
                <div style={{ fontSize: "1rem", fontWeight: 700, color: "#f4f4f4", marginTop: "0.25rem", letterSpacing: "0.04em" }}>{s.value}</div>
                <div style={{
                  position: "absolute", left: 0, top: 0, width: "2px", height: "100%",
                  background: "linear-gradient(#c0392b, transparent)", opacity: 0.6,
                }}/>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}

// ── BATMOBILE ──
export function BatmobileOverlay() {
  const [speed, setSpeed] = useState(0);
  const { ref, visible } = useReveal();

  useEffect(() => {
    if (!visible) return;
    let start: number | null = null;
    const dur = 1800;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 4);
      setSpeed(Math.floor(ease * 250));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [visible]);

  const stats = [
    { v: "0.8s", l: "0–100 km/h" },
    { v: "6.5L", l: "V8 Turbo" },
    { v: "3,200", l: "Horsepower" },
    { v: "EMP", l: "Override" },
  ];

  return (
    <div style={{
      position: "absolute", inset: 0, display: "flex", alignItems: "center",
      padding: "0 8rem",
    }}>
      <div>
        <Reveal><div style={num}>03 / 05</div></Reveal>
        <Reveal delay={100}>
          <div style={{ ...tag, color: "#e67e22" }}>
            <span style={{ ...rule, background: "#e67e22" }}/>The Machine
          </div>
        </Reveal>
        <Reveal delay={200}>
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
        <div ref={ref} style={{ display: "flex", alignItems: "baseline", gap: "0.8rem", margin: "2rem 0" }}>
          <span style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(5rem,14vw,11rem)",
            fontWeight: 900, lineHeight: 1,
            color: "#e67e22",
            textShadow: "0 0 60px rgba(230,126,34,0.35)",
          }}>{speed}</span>
          <span style={{ fontSize: "0.85rem", letterSpacing: "0.3em", color: "#5a5a68", paddingBottom: "2rem" }}>
            km/h<br/>top speed
          </span>
        </div>

        <Reveal delay={400}>
          <div style={{ display: "flex", gap: "3rem", flexWrap: "wrap" }}>
            {stats.map((s, i) => (
              <div key={i}>
                <div style={{ fontFamily: "'Cinzel', serif", fontSize: "1.6rem", fontWeight: 700, color: "#f4f4f4" }}>{s.v}</div>
                <div style={{ fontSize: "0.55rem", letterSpacing: "0.3em", color: "#5a5a68", textTransform: "uppercase", marginTop: "0.2rem" }}>{s.l}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}

// ── INTEL ──
export function IntelOverlay() {
  const [time, setTime] = useState("00:00:00");
  useEffect(() => {
    const tick = () => {
      const n = new Date();
      setTime(`${String(n.getHours()).padStart(2,"0")}:${String(n.getMinutes()).padStart(2,"0")}:${String(n.getSeconds()).padStart(2,"0")}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const targets = [
    { name: "Riddler Network — Cell Alpha", status: "ACTIVE", active: true },
    { name: "Falcone Cartel — Docks", status: "ACTIVE", active: true },
    { name: "GCPD Internal — 02 Officers", status: "WATCH", active: true },
    { name: "Penguin — Iceberg Lounge", status: "CONTAINED", active: false },
    { name: "Maroni Syndicate — East End", status: "CLEAR", active: false },
  ];

  const bars = [
    { label: "THREAT LEVEL", pct: 72 },
    { label: "COVERAGE", pct: 89 },
    { label: "RESPONSE", pct: 61 },
  ];

  return (
    <div style={{
      position: "absolute", inset: 0, display: "flex", alignItems: "center",
      padding: "0 8rem",
    }}>
      {/* HUD grid */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(rgba(192,57,43,0.04) 1px,transparent 1px), linear-gradient(90deg,rgba(192,57,43,0.04) 1px,transparent 1px)",
        backgroundSize: "60px 60px",
        pointerEvents: "none",
      }}/>

      {/* Corner markers */}
      {[
        { top: "1.5rem", left: "1.5rem", borderTop: "1px solid #c0392b", borderLeft: "1px solid #c0392b" },
        { top: "1.5rem", right: "1.5rem", borderTop: "1px solid #c0392b", borderRight: "1px solid #c0392b" },
        { bottom: "1.5rem", left: "1.5rem", borderBottom: "1px solid #c0392b", borderLeft: "1px solid #c0392b" },
        { bottom: "1.5rem", right: "1.5rem", borderBottom: "1px solid #c0392b", borderRight: "1px solid #c0392b" },
      ].map((s, i) => (
        <div key={i} style={{ position: "absolute", width: 28, height: 28, ...s as React.CSSProperties }}/>
      ))}

      <div style={{ width: "100%" }}>
        <Reveal><div style={num}>04 / 05</div></Reveal>
        <Reveal delay={100}><div style={tag}><span style={rule}/>The Intel</div></Reveal>
        <Reveal delay={200}>
          <h2 style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(2rem,5vw,4.5rem)",
            fontWeight: 900, color: "#f4f4f4",
          }}>
            Always watching.
          </h2>
        </Reveal>

        <Reveal delay={350}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr",
            gap: "1rem", marginTop: "2rem",
          }}>
            {/* Targets panel */}
            <div style={{
              border: "1px solid rgba(192,57,43,0.2)",
              background: "rgba(0,0,0,0.65)",
              backdropFilter: "blur(12px)",
              padding: "1.2rem",
            }}>
              <div style={{ fontSize: "0.52rem", letterSpacing: "0.4em", color: "#c0392b", marginBottom: "1rem" }}>
                [ ACTIVE TARGETS — SECTOR 7 ]
              </div>
              {targets.map((t, i) => (
                <div key={i} style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  padding: "0.5rem 0",
                  borderBottom: i < targets.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                }}>
                  <span style={{ fontSize: "0.72rem", letterSpacing: "0.06em", color: t.active ? "#e0e0e0" : "#5a5a68" }}>{t.name}</span>
                  <span style={{
                    fontSize: "0.48rem", letterSpacing: "0.25em", padding: "0.15rem 0.5rem",
                    color: t.active ? "#c0392b" : "#5a5a68",
                    border: `1px solid ${t.active ? "rgba(192,57,43,0.3)" : "rgba(90,90,104,0.3)"}`,
                  }}>{t.status}</span>
                </div>
              ))}
            </div>

            {/* Stats panel */}
            <div style={{
              border: "1px solid rgba(192,57,43,0.2)",
              background: "rgba(0,0,0,0.65)",
              backdropFilter: "blur(12px)",
              padding: "1.2rem",
            }}>
              <div style={{ fontSize: "0.52rem", letterSpacing: "0.4em", color: "#c0392b", marginBottom: "1rem" }}>
                [ STATUS ]
              </div>
              <div style={{
                fontFamily: "'Cinzel', serif", fontSize: "1.6rem", color: "#f4f4f4",
                letterSpacing: "0.05em",
              }}>{time}</div>
              <div style={{ fontSize: "0.5rem", letterSpacing: "0.25em", color: "#5a5a68", marginBottom: "1.5rem" }}>
                SYSTEM CLOCK
              </div>
              {bars.map((b, i) => (
                <div key={i} style={{ marginBottom: "0.8rem" }}>
                  <div style={{ fontSize: "0.48rem", letterSpacing: "0.3em", color: "#5a5a68", marginBottom: "0.3rem" }}>{b.label}</div>
                  <div style={{ height: "2px", background: "rgba(192,57,43,0.12)", position: "relative" }}>
                    <div style={{
                      height: "100%", width: `${b.pct}%`,
                      background: "#c0392b",
                      boxShadow: "0 0 6px #c0392b",
                    }}/>
                  </div>
                </div>
              ))}
            </div>

            {/* Coords panel */}
            <div style={{
              border: "1px solid rgba(192,57,43,0.2)",
              background: "rgba(0,0,0,0.65)",
              backdropFilter: "blur(12px)",
              padding: "1.2rem",
            }}>
              <div style={{ fontSize: "0.52rem", letterSpacing: "0.4em", color: "#c0392b", marginBottom: "1rem" }}>
                [ COORDINATES ]
              </div>
              <div style={{ fontFamily: "'Cinzel', serif", fontSize: "1.3rem", color: "#f4f4f4" }}>40.7128°</div>
              <div style={{ fontSize: "0.48rem", letterSpacing: "0.25em", color: "#5a5a68" }}>NORTH</div>
              <div style={{ fontFamily: "'Cinzel', serif", fontSize: "1.3rem", color: "#f4f4f4", marginTop: "1rem" }}>74.0060°</div>
              <div style={{ fontSize: "0.48rem", letterSpacing: "0.25em", color: "#5a5a68" }}>WEST</div>
              <div style={{ marginTop: "1.5rem", fontSize: "0.58rem", letterSpacing: "0.2em", color: "#c0392b" }}>
                ▲ BATCAVE — 2.3km
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

// ── DESCENT ──
export function DescentOverlay() {
  return (
    <div style={{
      position: "absolute", inset: 0,
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      textAlign: "center", padding: "4rem",
    }}>
      {/* Bat SVG background */}
      <svg style={{ position: "absolute", opacity: 0.04, width: "60vw", maxWidth: 700 }}
        viewBox="0 0 200 80" fill="white">
        <path d="M100 18C80 18 68 28 58 34 48 40 33 38 18 28c10 17 26 20 36 17-5 10-10 22-5 27 10-10 20-15 30-15 5 0 10 2 21 5 11-3 16-5 21-5 10 0 20 5 30 15 5-5 0-17-5-27 10 3 26 0 36-17-15 10-30 12-40 6-10-6-22-16-42-16Z"/>
      </svg>

      <div style={{ position: "relative" }}>
        <Reveal>
          <p style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(0.7rem,1.5vw,1rem)",
            letterSpacing: "0.6em",
            color: "#5a5a68",
            marginBottom: "2rem",
          }}>
            END OF NIGHT
          </p>
        </Reveal>

        <Reveal delay={150}>
          <h2 style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(3rem,12vw,9rem)",
            fontWeight: 900, lineHeight: 0.82,
            letterSpacing: "-0.03em",
            color: "#f4f4f4",
          }}>
            FEAR<br/>
            <em style={{ fontStyle: "normal", color: "#c0392b" }}>IS</em><br/>
            THE WEAPON.
          </h2>
        </Reveal>

        <Reveal delay={300}>
          <div style={{
            width: "1px", height: "60px",
            background: "linear-gradient(transparent, #c0392b, transparent)",
            margin: "2.5rem auto",
          }}/>
        </Reveal>

        <Reveal delay={450}>
          <p style={{
            fontSize: "0.92rem", letterSpacing: "0.12em",
            color: "#5a5a68", lineHeight: 2.2, maxWidth: 480, margin: "0 auto",
          }}>
            <strong style={{ color: "#e0e0e0" }}>Criminals are a cowardly,</strong> superstitious lot.<br/>
            I must be a creature of the night.<br/>
            I must become a <strong style={{ color: "#e0e0e0" }}>bat.</strong>
          </p>
        </Reveal>

        <Reveal delay={600}>
          <svg style={{ margin: "3rem auto 0", display: "block", opacity: 0.2 }}
            width="100" height="42" viewBox="0 0 200 80" fill="white">
            <path d="M100 18C80 18 68 28 58 34 48 40 33 38 18 28c10 17 26 20 36 17-5 10-10 22-5 27 10-10 20-15 30-15 5 0 10 2 21 5 11-3 16-5 21-5 10 0 20 5 30 15 5-5 0-17-5-27 10 3 26 0 36-17-15 10-30 12-40 6-10-6-22-16-42-16Z"/>
          </svg>
        </Reveal>
      </div>
    </div>
  );
}
