"use client";
import { useEffect, useRef, useState, useCallback } from "react";

interface Props {
  folder: string;       // e.g. "1Vigil"
  totalFrames: number;  // 240
  scrollHeight: number; // vh units of scroll for this section
  children?: React.ReactNode;
}

export default function FrameSequence({ folder, totalFrames, scrollHeight, children }: Props) {
  const containerRef   = useRef<HTMLDivElement>(null);
  const canvasRef      = useRef<HTMLCanvasElement>(null);
  const wrapRef        = useRef<HTMLDivElement>(null);
  const overlayRef     = useRef<HTMLDivElement>(null);
  const framesRef      = useRef<HTMLImageElement[]>([]);
  const loadedRef      = useRef(0);
  const currentFrameRef= useRef(0);
  const rafRef         = useRef<number>(0);
  const [loaded, setLoaded]   = useState(false);
  const [loadPct, setLoadPct] = useState(0);
  const [entered, setEntered] = useState(false);

  // ── Preload frames ──────────────────────────────────────────────────
  useEffect(() => {
    framesRef.current = [];
    loadedRef.current = 0;
    let cancelled = false;
    const pad = (n: number) => String(n).padStart(3, "0");

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      img.src = `/${folder}/ezgif-frame-${pad(i)}.jpg`;
      img.onload = () => {
        if (cancelled) return;
        loadedRef.current++;
        setLoadPct(Math.round((loadedRef.current / totalFrames) * 100));
        if (loadedRef.current === totalFrames) setLoaded(true);
      };
      img.onerror = () => { if (!cancelled) loadedRef.current++; };
      framesRef.current[i - 1] = img;
    }
    return () => { cancelled = true; };
  }, [folder, totalFrames]);

  // ── Draw frame ──────────────────────────────────────────────────────
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const img    = framesRef.current[index];
    if (!canvas || !img?.complete) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Cover-fit draw
    const cw = canvas.width,  ch = canvas.height;
    const iw = img.naturalWidth || cw;
    const ih = img.naturalHeight || ch;
    const scale = Math.max(cw / iw, ch / ih);
    const sw = iw * scale, sh = ih * scale;
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, (cw - sw) / 2, (ch - sh) / 2, sw, sh);
  }, []);

  // ── Scroll — frame + perspective parallax ──────────────────────────
  useEffect(() => {
    const container = containerRef.current;
    const wrap      = wrapRef.current;
    const overlay   = overlayRef.current;
    if (!container) return;

    const onScroll = () => {
      const rect     = container.getBoundingClientRect();
      const scrolled = -rect.top;
      const total    = rect.height - window.innerHeight;
      if (total <= 0) return;

      const progress = Math.max(0, Math.min(1, scrolled / total));

      // ── Frame scrub
      const frameIndex = Math.min(
        Math.floor(progress * (totalFrames - 1)),
        totalFrames - 1
      );
      if (frameIndex !== currentFrameRef.current) {
        currentFrameRef.current = frameIndex;
        cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => drawFrame(frameIndex));
      }

      // ── Subtle 3-D tilt on canvas wrapper (parallax depth)
      if (wrap) {
        const tiltX =  (progress - 0.5) * 4;   // ±2 deg on X
        const tiltY =  (progress - 0.5) * -2;  // ±1 deg on Y
        const scale  = 1 + progress * 0.04;     // very slight zoom
        wrap.style.transform = `perspective(1200px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(${scale})`;
      }

      // ── Content overlay subtle parallax (moves slightly counter)
      if (overlay) {
        const shift = (0.5 - progress) * 30; // px
        overlay.style.transform = `translateY(${shift}px)`;
      }

      // ── Trigger content entrance after first 5 %
      if (progress > 0.04 && !entered) setEntered(true);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    if (loaded) drawFrame(0);
    return () => window.removeEventListener("scroll", onScroll);
  }, [loaded, totalFrames, drawFrame, entered]);

  // ── Intersection — entrance detection ──────────────────────────────
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setEntered(true); },
      { threshold: 0.08 }
    );
    obs.observe(container);
    return () => obs.disconnect();
  }, []);

  // ── Canvas resize ───────────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
      drawFrame(currentFrameRef.current);
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [drawFrame]);

  return (
    <div
      ref={containerRef}
      style={{ height: `${scrollHeight}vh`, position: "relative" }}
    >
      {/* ── Sticky viewport ─────────────────────────────────────────── */}
      <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden" }}>

        {/* Canvas wrapper — receives 3-D tilt transform */}
        <div
          ref={wrapRef}
          style={{
            position: "absolute",
            inset: "-5%",          // slight overscan so tilt never shows edges
            transformOrigin: "50% 50%",
            willChange: "transform",
            transition: "transform 0.12s linear",
          }}
        >
          <canvas
            ref={canvasRef}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
        </div>

        {/* ── Loading overlay ─────────────────────────────────────── */}
        {!loaded && (
          <div style={{
            position: "absolute", inset: 0,
            background: "#000",
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
            zIndex: 20,
          }}>
            {/* Bat logo pulsing */}
            <svg
              width="80" height="34"
              viewBox="0 0 200 80"
              fill="rgba(192,57,43,0.85)"
              style={{ animation: "glowPulse 1.4s ease-in-out infinite" }}
            >
              <path d="M100 18C80 18 68 28 58 34 48 40 33 38 18 28c10 17 26 20 36 17-5 10-10 22-5 27 10-10 20-15 30-15 5 0 10 2 21 5 11-3 16-5 21-5 10 0 20 5 30 15 5-5 0-17-5-27 10 3 26 0 36-17-15 10-30 12-40 6-10-6-22-16-42-16Z"/>
            </svg>

            {/* Shimmer progress bar */}
            <div style={{
              marginTop: "2.5rem",
              width: "220px", height: "1px",
              background: "rgba(192,57,43,0.15)",
              position: "relative", overflow: "hidden",
              borderRadius: "1px",
            }}>
              <div style={{
                height: "100%",
                width: `${loadPct}%`,
                background: "linear-gradient(90deg, #c0392b, #e67e22, #c0392b)",
                backgroundSize: "200% 100%",
                animation: "shimmer 1.6s linear infinite",
                boxShadow: "0 0 10px rgba(192,57,43,0.7)",
                transition: "width 0.15s ease",
              }} />
            </div>
            <p style={{
              marginTop: "1.2rem",
              fontFamily: "'Cinzel', serif",
              fontSize: "0.5rem",
              letterSpacing: "0.5em",
              color: "rgba(192,57,43,0.5)",
              animation: "hudBlink 3s ease infinite",
            }}>
              {loadPct}% — INITIALISING
            </p>
          </div>
        )}

        {/* ── Radial vignette ────────────────────────────────────── */}
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse 85% 85% at 50% 50%, transparent 25%, rgba(0,0,0,0.72) 100%)",
          pointerEvents: "none",
          zIndex: 1,
        }} />

        {/* ── Bottom gradient ─────────────────────────────────────── */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: "35%",
          background: "linear-gradient(transparent, rgba(0,0,0,0.95))",
          pointerEvents: "none",
          zIndex: 2,
        }} />

        {/* ── Top gradient (subtle) ───────────────────────────────── */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: "20%",
          background: "linear-gradient(rgba(0,0,0,0.5), transparent)",
          pointerEvents: "none",
          zIndex: 2,
        }} />

        {/* ── Section content overlay ─────────────────────────────── */}
        <div
          ref={overlayRef}
          style={{
            position: "relative",
            zIndex: 5,
            height: "100%",
            willChange: "transform",
            transition: "transform 0.08s linear",
            opacity: entered ? 1 : 0,
            transform: entered ? "translateY(0)" : "translateY(20px)",
            /* CSS transition for entrance — smooth fade up */
            transitionProperty: "opacity, transform",
            transitionDuration: "1.1s, 1.1s",
            transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1), cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
