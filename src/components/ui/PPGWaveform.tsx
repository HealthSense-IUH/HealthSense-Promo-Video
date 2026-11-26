import React from "react";
import { useCurrentFrame } from "remotion";

export const PPGWaveform: React.FC<{
  colorClass?: string;
  isIrregular?: boolean;
  showWindowOverlay?: boolean;
}> = ({
  colorClass = "text-blue-600",
  isIrregular = false,
  showWindowOverlay = true,
}) => {
  const frame = useCurrentFrame();

  const width = 960;
  const height = 210;
  const baselineY = 148;

  // Deterministic pseudo-random helper for irregular RR intervals & amplitude
  const pseudo = (n: number) => {
    const s = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
    return s - Math.floor(s);
  };

  let path = `M 0 ${baselineY}`;
  for (let x = 0; x <= width; x += 4) {
    const t = x + frame * 5.5;
    let y = baselineY;

    if (!isIrregular) {
      // Realistic sinus PPG morphology: systolic peak + dicrotic notch + diastolic wave
      const period = 165;
      const phase = (t % period) / period;
      const systolic = Math.exp(-Math.pow((phase - 0.24) / 0.065, 2)) * 96;
      const diastolic = Math.exp(-Math.pow((phase - 0.48) / 0.095, 2)) * 34;
      const wander = Math.sin(t / 95) * 4;
      y = baselineY - systolic - diastolic + wander;
    } else {
      // AFib PPG morphology: irregularly irregular beat intervals + varying amplitudes + baseline tremor
      const bucket = Math.floor(t / 115);
      const localPeriod = 82 + pseudo(bucket) * 68;
      const phase = ((t % localPeriod) + localPeriod) % localPeriod / localPeriod;
      const amp = 46 + pseudo(bucket + 17) * 58;
      const systolic = Math.exp(-Math.pow((phase - 0.22) / 0.06, 2)) * amp;
      const tremor =
        Math.sin(t * 0.23) * 7 +
        Math.cos(t * 0.41) * 5 +
        Math.sin(t * 0.11) * 4;
      y = baselineY - systolic + tremor;
    }

    path += ` L ${x} ${y.toFixed(1)}`;
  }

  const scanPercent = ((frame * 1.4) % 72) + 4;

  return (
    <div className="w-full h-[220px] bg-slate-950 rounded-[2rem] overflow-hidden border border-slate-800 flex items-center relative shadow-[inset_0_0_50px_rgba(0,0,0,0.65)]">
      {/* Clinical ECG/PPG Grid */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(rgba(148,163,184,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.22) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* 30s Sliding Window highlight */}
      {showWindowOverlay && (
        <div
          className={`absolute top-3 bottom-3 w-[24%] rounded-2xl border-2 ${
            isIrregular
              ? "bg-rose-500/15 border-rose-400/70"
              : "bg-cyan-400/12 border-cyan-400/60"
          }`}
          style={{ left: `${scanPercent}%` }}
        >
          <span
            className={`absolute top-2 left-3 text-xs font-bold tracking-wider uppercase px-2 py-0.5 rounded-md ${
              isIrregular
                ? "bg-rose-500/80 text-white"
                : "bg-cyan-500/80 text-slate-950"
            }`}
          >
            30s Window
          </span>
        </div>
      )}

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className={`w-full h-full relative z-10 ${colorClass}`}
        preserveAspectRatio="none"
      >
        <path
          d={path}
          fill="none"
          stroke="currentColor"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ filter: "drop-shadow(0px 0px 8px currentColor)" }}
        />
      </svg>

      {/* Live status pill */}
      <div className="absolute bottom-3 right-5 z-20 flex items-center space-x-2 bg-slate-900/85 border border-slate-700 px-4 py-1.5 rounded-full">
        <div
          className={`w-2.5 h-2.5 rounded-full ${
            isIrregular ? "bg-rose-500" : "bg-emerald-400"
          }`}
        />
        <span className="text-sm font-semibold text-slate-200 tracking-wide">
          {isIrregular ? "PPG 25Hz • RR Bất thường" : "PPG 25Hz • SQI Đạt chuẩn"}
        </span>
      </div>
    </div>
  );
};
