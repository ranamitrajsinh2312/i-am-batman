"use client";
import { useEffect, useRef, useState, useCallback } from "react";

interface Props {
  folder: string;       // e.g. "1Vigil"
  totalFrames: number;  // 240
  scrollHeight: number; // vh units of scroll for this section
  children?: React.ReactNode;
}

export default function FrameSequence({ folder, totalFrames, scrollHeight, children }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const loadedRef = useRef(0);
  const currentFrameRef = useRef(0);
  const rafRef = useRef<number>(0);
  const [loaded, setLoaded] = useState(false);
  const [loadPct, setLoadPct] = useState(0);

  // Preload all frames
  useEffect(() => {
    framesRef.current = [];
    loadedRef.current = 0;
    let cancelled = false;

    const pad = (n: number) => String(n).padStart(3, "0");

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      img.src = `/frames/${folder}/ezgif-frame-${pad(i)}.jpg`;
      img.onload = () => {
        if (cancelled) return;
        loadedRef.current++;
        const pct = Math.round((loadedRef.current / totalFrames) * 100);
        setLoadPct(pct);
        if (loadedRef.current === totalFrames) setLoaded(true);
      };
      img.onerror = () => { if (!cancelled) { loadedRef.current++; } };
      framesRef.current[i - 1] = img;
    }

    return () => { cancelled = true; };
  }, [folder, totalFrames]);

  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const img = framesRef.current[index];
    if (!canvas || !img?.complete) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  }, []);

  // Scroll handler
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const onScroll = () => {
      const rect = container.getBoundingClientRect();
      const scrolled = -rect.top;
      const total = rect.height - window.innerHeight;
      if (total <= 0) return;
      const progress = Math.max(0, Math.min(1, scrolled / total));
      const frameIndex = Math.min(
        Math.floor(progress * (totalFrames - 1)),
        totalFrames - 1
      );

      if (frameIndex !== currentFrameRef.current) {
        currentFrameRef.current = frameIndex;
        cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => drawFrame(frameIndex));
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    // Draw first frame immediately when loaded
    if (loaded) drawFrame(0);
    return () => window.removeEventListener("scroll", onScroll);
  }, [loaded, totalFrames, drawFrame]);

  // Canvas resize
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      canvas.width = window.innerWidth;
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
      {/* Sticky canvas viewport */}
      <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden" }}>
        <canvas
          ref={canvasRef}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />

        {/* Loading overlay */}
        {!loaded && (
          <div style={{
            position: "absolute", inset: 0,
            background: "#000",
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
            zIndex: 10,
          }}>
            <svg width="80" height="34" viewBox="0 0 200 80" fill="rgba(192,57,43,0.8)">
              <path d="M100 18C80 18 68 28 58 34 48 40 33 38 18 28c10 17 26 20 36 17-5 10-10 22-5 27 10-10 20-15 30-15 5 0 10 2 21 5 11-3 16-5 21-5 10 0 20 5 30 15 5-5 0-17-5-27 10 3 26 0 36-17-15 10-30 12-40 6-10-6-22-16-42-16Z"/>
            </svg>
            <div style={{
              marginTop: "2rem",
              width: "200px", height: "1px",
              background: "rgba(192,57,43,0.2)",
              position: "relative", overflow: "hidden",
            }}>
              <div style={{
                height: "100%",
                background: "var(--bat-red)",
                width: `${loadPct}%`,
                transition: "width 0.2s",
                boxShadow: "0 0 8px var(--bat-red)",
              }} />
            </div>
            <p style={{
              marginTop: "1rem",
              fontFamily: "'Cinzel', serif",
              fontSize: "0.55rem",
              letterSpacing: "0.4em",
              color: "rgba(192,57,43,0.6)",
            }}>
              {loadPct}% — INITIALISING
            </p>
          </div>
        )}

        {/* Dark vignette */}
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 30%, rgba(0,0,0,0.7) 100%)",
          pointerEvents: "none",
        }} />

        {/* Bottom fade */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: "30%",
          background: "linear-gradient(transparent, #000)",
          pointerEvents: "none",
        }} />

        {/* Section content overlay */}
        <div style={{ position: "relative", zIndex: 5, height: "100%" }}>
          {children}
        </div>
      </div>
    </div>
  );
}
