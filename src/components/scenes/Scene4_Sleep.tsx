import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Interactive,
} from "remotion";
import { Moon, Heart, Activity } from "lucide-react";

export const Scene4_Sleep: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, 15, 165, 180], [0, 1, 1, 0], {
    extrapolateRight: "clamp",
  });

  const mainScale = spring({ frame: frame - 10, fps, config: { damping: 14 } });

  // Simulate Sleep Graph path drawing
  const pathProgress = spring({
    frame: frame - 20,
    fps,
    config: { damping: 50, mass: 2 },
  });
  const pathLength = 2500; // Approx length of the path

  // Moon floating effect
  const moonFloat = Math.sin(frame / 15) * 10;

  // Wave breathing effect
  const waveBreathe = Math.sin(frame / 10) * 10;

  return (
    <AbsoluteFill
      style={{ opacity }}
      className="flex flex-col items-center justify-center bg-transparent"
    >
      {/* Title */}
      <Interactive.Div
        name="Title"
        className="absolute top-24 text-center z-10 w-full px-20"
      >
        <h1 className="text-7xl leading-tight font-bold font-heading text-slate-900 tracking-tight drop-shadow-md">
          Khám phá Giấc ngủ
        </h1>
        <p className="text-4xl text-slate-600 mt-6 font-medium tracking-wide">
          Phân tích các giai đoạn và chất lượng giấc ngủ chuyên sâu
        </p>
      </Interactive.Div>
      <div className="flex w-full max-w-6xl h-[750px] mt-40 relative z-10">
        {/* Full Center: Sleep */}
        <Interactive.Div
          name="Sleep Tracking"
          style={{
            scale: mainScale,
            translate: "0px 30.4px",
          }}
          className="w-full h-full bg-white/80 backdrop-blur-2xl border border-slate-200 rounded-[4rem] shadow-[0_30px_60px_-15px_rgba(99,102,241,0.3)] flex flex-col items-center justify-center p-16 relative text-slate-100"
        >
          <div className="flex flex-col w-full h-full justify-between">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-8">
                <div
                  className="p-8 bg-health-sleep/20 rounded-[2.5rem] text-health-sleep border border-health-sleep/30 shadow-[0_0_40px_rgba(99,102,241,0.5)]"
                  style={{ transform: `translateY(${moonFloat}px)` }}
                >
                  <Moon size={80} style={{ filter: 'drop-shadow(0 0 10px rgba(99,102,241,0.8))' }} />
                </div>
                <div>
                  <h3 className="text-5xl font-black font-heading text-slate-900">
                    Giấc ngủ đêm qua
                  </h3>
                  <p className="text-3xl text-slate-600 font-medium mt-3">
                    7 giờ 24 phút
                  </p>
                </div>
              </div>

              <div className="text-center bg-indigo-500/20 rounded-[2.5rem] p-8 border border-indigo-500/30 shadow-[0_0_30px_rgba(99,102,241,0.2)]">
                <span className="text-6xl text-indigo-400 font-black">85</span>
                <p className="text-2xl text-indigo-300 font-medium mt-2">
                  Điểm Giấc ngủ
                </p>
              </div>
            </div>

            {/* Sleep Vital Cards */}
            <div className="flex space-x-8 w-full px-12 mt-6">
              <div className="flex-1 flex items-center bg-white/80 rounded-[2rem] p-6 border border-slate-200 hover:shadow-[0_10px_30px_rgba(244,63,94,0.2)] transition-all duration-300">
                <Heart size={48} className="text-rose-500 mr-6 animate-pulse" style={{ filter: 'drop-shadow(0 0 10px rgba(244,63,94,0.8))' }} />
                <div>
                  <span className="text-slate-600 text-xl font-bold uppercase tracking-wider">
                    Nhịp tim khi ngủ
                  </span>
                  <p className="text-5xl font-black text-slate-900 mt-2">
                    55{" "}
                    <span className="text-3xl font-bold text-slate-600">
                      BPM
                    </span>
                  </p>
                </div>
              </div>
              <div className="flex-1 flex items-center bg-white/80 rounded-[2rem] p-6 border border-slate-200 hover:shadow-[0_10px_30px_rgba(6,182,212,0.2)] transition-all duration-300">
                <Activity
                  size={48}
                  className="text-cyan-400 mr-6"
                  style={{
                    transform: `scale(${1 + Math.sin(frame / 10) * 0.1})`,
                    filter: 'drop-shadow(0 0 10px rgba(34,211,238,0.8))'
                  }}
                />
                <div>
                  <span className="text-slate-600 text-xl font-bold uppercase tracking-wider">
                    SpO2 Trung bình
                  </span>
                  <p className="text-5xl font-black text-slate-900 mt-2">
                    97{" "}
                    <span className="text-3xl font-bold text-slate-600">%</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Hypnogram / Sleep Cycle Line Chart */}
            <div className="flex-1 flex items-end justify-between px-12 mt-8 relative w-full h-full">
              {/* Background horizontal lines */}
              <div className="absolute inset-x-12 inset-y-0 flex flex-col justify-between py-6">
                <div className="w-full border-b-2 border-slate-200/60 flex justify-end">
                  <span className="text-slate-600 text-xl font-bold -mt-4 absolute right-0 bg-white/80 px-2 rounded-md">
                    Thức
                  </span>
                </div>
                <div className="w-full border-b-2 border-slate-200/60 flex justify-end">
                  <span className="text-slate-600 text-xl font-bold -mt-4 absolute right-0 bg-white/80 px-2 rounded-md">
                    REM
                  </span>
                </div>
                <div className="w-full border-b-2 border-slate-200/60 flex justify-end">
                  <span className="text-slate-600 text-xl font-bold -mt-4 absolute right-0 bg-white/80 px-2 rounded-md">
                    Nông
                  </span>
                </div>
                <div className="w-full border-b-2 border-slate-200/60 flex justify-end">
                  <span className="text-slate-600 text-xl font-bold -mt-4 absolute right-0 bg-white/80 px-2 rounded-md">
                    Sâu
                  </span>
                </div>
              </div>

              {/* Glowing Background Glow behind the chart */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent opacity-60 mix-blend-multiply pointer-events-none" />

              {/* SVG Line (With breathing motion and right-side spacing to prevent text overlap) */}
              <div
                className="absolute left-12 right-32 inset-y-0"
                style={{ transform: `translateY(${waveBreathe}px)` }}
              >
                <svg
                  viewBox="0 0 1000 200"
                  className="w-full h-full overflow-visible"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient
                      id="sleepGradient"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#818cf8" />
                      <stop offset="50%" stopColor="#6366f1" />
                      <stop offset="100%" stopColor="#3b82f6" />
                    </linearGradient>
                    <filter
                      id="glow"
                      x="-20%"
                      y="-20%"
                      width="140%"
                      height="140%"
                    >
                      <feGaussianBlur stdDeviation="6" result="blur" />
                      <feComposite
                        in="SourceGraphic"
                        in2="blur"
                        operator="over"
                      />
                    </filter>
                  </defs>
                  <path
                    d="M 0,20 C 50,20 80,75 100,75 C 130,75 160,130 200,130 C 230,130 250,180 300,180 C 350,180 400,130 450,130 C 480,130 500,75 550,75 C 600,75 620,130 680,130 C 720,130 750,75 800,75 C 850,75 880,180 920,180 C 960,180 980,20 1000,20"
                    fill="none"
                    stroke="url(#sleepGradient)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    filter="url(#glow)"
                    strokeDasharray={pathLength}
                    strokeDashoffset={pathLength - pathLength * pathProgress}
                  />
                </svg>
              </div>
            </div>
          </div>
        </Interactive.Div>
      </div>
    </AbsoluteFill>
  );
};
