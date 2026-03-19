import { useEffect, useState } from "react";

const BOOT_LINES = [
  "> initializing_portfolio.exe",
  "> loading_modules... [django, react, opencv]",
  "> mounting_filesystem... OK",
  "> auth_service............. READY",
  "> api_gateway.............. READY",
  "> cv_pipeline.............. READY",
  "> boot sequence complete",
];

export default function PageLoader() {
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);
  const [done, setDone] = useState<boolean>(false);
  const [charIndex, setCharIndex] = useState<number>(0);
  const [currentLineText, setCurrentLineText] = useState<string>("");

  // Typewriter for each line
  useEffect(() => {
    if (visibleLines >= BOOT_LINES.length) return;

    const line = BOOT_LINES[visibleLines];
    if (charIndex < line.length) {
      const t = setTimeout(() => {
        setCurrentLineText((prev) => prev + line[charIndex]);
        setCharIndex((i) => i + 1);
      }, 45);
      return () => clearTimeout(t);
    } else {
      // Line finished — move to next
      const t = setTimeout(() => {
        setVisibleLines((l) => l + 1);
        setCharIndex(0);
        setCurrentLineText("");
      }, 400);
      return () => clearTimeout(t);
    }
  }, [charIndex, visibleLines]);

  // Progress bar
  useEffect(() => {
    const target = Math.min(100, Math.round((visibleLines / BOOT_LINES.length) * 100));
    const t = setInterval(() => {
      setProgress((p) => {
        if (p >= target) { clearInterval(t); return p; }
        return p + 1;
      });
    }, 12);
    return () => clearInterval(t);
  }, [visibleLines]);

  // Fade out when all lines done
  useEffect(() => {
    if (visibleLines >= BOOT_LINES.length && progress >= 100) {
      const t = setTimeout(() => setDone(true), 600);
      return () => clearTimeout(t);
    }
  }, [visibleLines, progress]);

  const completedLines = BOOT_LINES.slice(0, visibleLines);

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#050505] font-mono"
      style={{
        transition: "opacity 0.8s ease, visibility 0.8s ease",
        opacity: done ? 0 : 1,
        visibility: done ? "hidden" : "visible",
      }}
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(59,130,246,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-lg px-6">
        {/* Header */}
        <div className="mb-8 flex items-center gap-3">
          {/* Animated logo mark */}
          <div className="relative h-10 w-10 flex-shrink-0">
            <div
              className="absolute inset-0 rounded-sm border border-blue-500/30"
              style={{ animation: "spin 8s linear infinite" }}
            />
            <div
              className="absolute inset-[3px] rounded-sm border border-blue-500/20"
              style={{ animation: "spin 5s linear infinite reverse" }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-2 w-2 rounded-full bg-blue-500" style={{ animation: "pulse 1.5s ease-in-out infinite" }} />
            </div>
          </div>
          <div>
            <p className="text-white text-sm font-bold uppercase tracking-[0.25em]">Akshay</p>
            <p className="text-blue-500/60 text-[10px] tracking-[0.2em] uppercase">Portfolio v2.0 — Boot Sequence</p>
          </div>
        </div>

        {/* Terminal window */}
        <div className="rounded-lg border border-gray-800 bg-[#0a0a0a] overflow-hidden">
          {/* Terminal title bar */}
          <div className="flex items-center gap-2 border-b border-gray-800 bg-[#111] px-4 py-2.5">
            <div className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
            <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
            <div className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
            <span className="ml-3 text-[10px] text-gray-600 tracking-widest uppercase">bash — portfolio</span>
          </div>

          {/* Terminal body */}
          <div className="p-5 min-h-[220px] flex flex-col justify-start gap-1.5">
            {completedLines.map((line, i) => (
              <p key={i} className="text-xs leading-relaxed" style={{ color: getLineColor(line) }}>
                {line}
                {line.includes("READY") && (
                  <span className="ml-2 text-green-400">✓</span>
                )}
              </p>
            ))}

            {/* Currently typing line */}
            {visibleLines < BOOT_LINES.length && (
              <p className="text-xs text-gray-300 leading-relaxed">
                {currentLineText}
                <span
                  className="inline-block w-[7px] h-[13px] bg-blue-400 ml-[1px] align-middle"
                  style={{ animation: "blink 1s step-end infinite" }}
                />
              </p>
            )}
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[10px] text-gray-600 uppercase tracking-widest">Loading</span>
            <span className="text-[10px] text-blue-500 font-bold tabular-nums">{progress}%</span>
          </div>
          <div className="h-[2px] w-full bg-gray-900 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 rounded-full"
              style={{
                width: `${progress}%`,
                transition: "width 0.1s linear",
                boxShadow: "0 0 8px rgba(59,130,246,0.8)",
              }}
            />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.5; transform: scale(0.8); }
        }
      `}</style>
    </div>
  );
}

function getLineColor(line: string): string {
  if (line.startsWith(">")) return "#6b7280";       // gray-500 for commands
  if (line.includes("READY")) return "#4ade80";     // green for ready
  if (line.includes("complete")) return "#60a5fa";  // blue for done
  return "#9ca3af";
}