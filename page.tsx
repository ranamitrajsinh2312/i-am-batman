import Nav from "@/components/Nav";
import FrameSequence from "@/components/FrameSequence";
import {
  VigilOverlay,
  ArsenalOverlay,
  BatmobileOverlay,
  IntelOverlay,
  DescentOverlay,
} from "@/components/SectionOverlays";

// Section config — 240 frames each, scroll height controls how long each section plays
const SECTIONS = [
  { id: "vigil",     folder: "1Vigil",      frames: 240, scrollHeight: 400 },
  { id: "arsenal",   folder: "2Arsenal",    frames: 240, scrollHeight: 400 },
  { id: "batmobile", folder: "3Batmobile",  frames: 240, scrollHeight: 400 },
  { id: "intel",     folder: "4Intel",      frames: 240, scrollHeight: 400 },
  { id: "descent",   folder: "5Descent",    frames: 240, scrollHeight: 400 },
];

const overlays = [VigilOverlay, ArsenalOverlay, BatmobileOverlay, IntelOverlay, DescentOverlay];

// Thin divider band between sections
function Band() {
  return (
    <div style={{
      height: "1px",
      background: "linear-gradient(90deg, transparent, rgba(192,57,43,0.4), transparent)",
    }}/>
  );
}

export default function Home() {
  return (
    <>
      <Nav />

      {SECTIONS.map((section, i) => {
        const Overlay = overlays[i];
        return (
          <div key={section.id}>
            <section id={section.id}>
              <FrameSequence
                folder={section.folder}
                totalFrames={section.frames}
                scrollHeight={section.scrollHeight}
              >
                <Overlay />
              </FrameSequence>
            </section>
            {i < SECTIONS.length - 1 && <Band />}
          </div>
        );
      })}

      {/* Footer */}
      <footer style={{
        background: "#000",
        borderTop: "1px solid rgba(192,57,43,0.15)",
        padding: "3rem",
        textAlign: "center",
      }}>
        <svg width="50" height="21" viewBox="0 0 200 80" fill="rgba(192,57,43,0.4)">
          <path d="M100 18C80 18 68 28 58 34 48 40 33 38 18 28c10 17 26 20 36 17-5 10-10 22-5 27 10-10 20-15 30-15 5 0 10 2 21 5 11-3 16-5 21-5 10 0 20 5 30 15 5-5 0-17-5-27 10 3 26 0 36-17-15 10-30 12-40 6-10-6-22-16-42-16Z"/>
        </svg>
        <p style={{
          marginTop: "1.5rem",
          fontFamily: "'Cinzel', serif",
          fontSize: "0.52rem",
          letterSpacing: "0.5em",
          color: "rgba(90,90,104,0.6)",
        }}>
          GOTHAM CITY — THE DARK SENTINEL — YEAR TWO
        </p>
      </footer>
    </>
  );
}
