import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Interactive,
} from "remotion";
import {
  HeartPulse,
  Footprints,
  Flame,
  Route,
  Timer,
  Zap,
} from "lucide-react";
import { AnimatedText } from "../ui/AnimatedText";
import { DataCard } from "../ui/DataCard";

export const Scene3_Workout: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, 15, 210, 225], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const centerScale = spring({
    frame: frame - 14,
    fps,
    config: { damping: 13 },
  });

  // Live simulated running workout telemetry
  const bpm = Math.round(138 + Math.sin(frame / 9) * 8);
  const distanceKm = (4.2 + frame * 0.008).toFixed(2);
  const paceSec = Math.round(332 - Math.sin(frame / 18) * 6);
  const paceFormatted = `${Math.floor(paceSec / 60)}'${String(paceSec % 60).padStart(2, "0")}"`;
  const steps = (5420 + Math.floor(frame * 2.8)).toLocaleString("en-US");
  const calories = 345 + Math.floor(frame * 0.45);
  const routeProgress = interpolate(frame, [15, 195], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{ opacity }}
      className="flex flex-col items-center justify-center px-20 py-14 bg-transparent"
    >
      {/* Subtle Macro Watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.035] overflow-hidden"
        style={{
          transform: `translateX(${interpolate(frame, [0, 225], [80, -80])}px)`,
        }}
      >
        <h1 className="text-[240px] font-black whitespace-nowrap text-slate-900 tracking-tighter">
          RUNNING • WORKOUT
        </h1>
      </div>

      {/* Title */}
      <Interactive.Div
        name="Title"
        className="absolute top-14 text-center z-10 w-full px-20"
      >
        <div className="inline-flex items-center space-x-3 bg-emerald-600/10 border border-emerald-600/25 px-6 py-2 rounded-full mb-4">
          <Zap size={24} className="text-emerald-600" />
          <span className="text-xl font-bold text-emerald-700 tracking-widest uppercase">
            Active Workout & Daily Steps
          </span>
        </div>
        <h1 className="text-7xl leading-tight font-black font-heading text-slate-900 tracking-tight">
          <AnimatedText text="Chạy bộ & Tập luyện Thông minh" delay={5} />
        </h1>
        <p className="text-3xl text-slate-600 mt-3 font-medium">
          <AnimatedText
            text="Theo dõi nhịp tim vùng vận động, quãng đường, pace, bước chân và calo"
            delay={14}
          />
        </p>
      </Interactive.Div>

      {/* Main Layout */}
      <div className="grid grid-cols-12 gap-8 items-center w-full max-w-[1520px] mt-40 relative z-10">
        {/* Left Column: Distance + Pace */}
        <div className="col-span-4 flex flex-col space-y-7">
          <DataCard
            title="Quãng đường"
            value={distanceKm}
            unit="km"
            subtitle="Chạy bộ ngoài trời • GPS"
            icon={<Route size={40} />}
            colorClass="text-blue-600"
            badgeBgClass="bg-blue-50 border-blue-100"
            delay={18}
          />
          <DataCard
            title="Tốc độ (Pace)"
            value={paceFormatted}
            unit="/km"
            subtitle="Nhịp chạy ổn định"
            icon={<Timer size={40} />}
            colorClass="text-cyan-600"
            badgeBgClass="bg-cyan-50 border-cyan-100"
            delay={28}
          />
        </div>

        {/* Center Column: Heart Rate Ring + Animated Running Track */}
        <div className="col-span-4 flex flex-col items-center justify-center">
          <Interactive.Div
            name="Heart Rate Center"
            style={{
              transform: `scale(${centerScale * (1 + Math.sin(frame / 5) * 0.025)})`,
            }}
            className="w-[390px] h-[390px] rounded-full bg-white/95 backdrop-blur-2xl shadow-[0_32px_70px_-18px_rgba(225,29,72,0.38)] border-2 border-rose-100 flex flex-col items-center justify-center relative"
          >
            <div className="absolute inset-3 rounded-full border-[8px] border-rose-500/15" />
            <div className="inline-flex items-center space-x-2 bg-rose-50 text-rose-600 border border-rose-200 px-4 py-1.5 rounded-full text-lg font-bold mb-2">
              <HeartPulse size={22} />
              <span>Cardio Zone</span>
            </div>
            <span
              className="text-[132px] font-black leading-none text-rose-600 tracking-tighter"
              style={{ textShadow: "0 12px 32px rgba(225,29,72,0.28)" }}
            >
              {bpm}
            </span>
            <span className="text-3xl text-slate-500 font-bold tracking-widest mt-2">
              BPM
            </span>
          </Interactive.Div>

          {/* Mini Animated Route Progress Bar */}
          <div className="w-full max-w-[380px] mt-8 bg-white/90 border border-slate-200 rounded-3xl px-6 py-4 shadow-md">
            <div className="flex justify-between text-lg font-bold text-slate-600 mb-2">
              <span>Mục tiêu 5.0 km</span>
              <span className="text-emerald-600">
                {Math.min(100, Math.round((Number(distanceKm) / 5) * 100))}%
              </span>
            </div>
            <div className="w-full h-3.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full"
                style={{ width: `${65 + routeProgress * 28}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right Column: Steps + Calories */}
        <div className="col-span-4 flex flex-col space-y-7">
          <DataCard
            title="Bước chân"
            value={steps}
            unit="bước"
            subtitle="Đồng bộ hàng ngày tự động"
            icon={<Footprints size={40} />}
            colorClass="text-emerald-600"
            badgeBgClass="bg-emerald-50 border-emerald-100"
            delay={24}
          />
          <DataCard
            title="Tiêu thụ Calo"
            value={calories}
            unit="kcal"
            subtitle="Lưu tự động vào Lịch sử tập"
            icon={<Flame size={40} />}
            colorClass="text-orange-500"
            badgeBgClass="bg-orange-50 border-orange-100"
            delay={34}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
