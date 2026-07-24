import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Interactive,
} from "remotion";
import { HeartPulse, Droplets, Footprints, Flame } from "lucide-react";
import { AnimatedText } from "../ui/AnimatedText";
import { DataCard } from "../ui/DataCard";

export const Scene2_Workout: React.FC = () => {
  const frame = useCurrentFrame();

  // Opacity of the whole scene
  const opacity = interpolate(frame, [0, 15, 195, 210], [0, 1, 1, 0], {
    extrapolateRight: "clamp",
  });

  // Simulate changing data
  const baseBpm = 110;
  const bpm = Math.round(baseBpm + Math.sin(frame / 10) * 15);

  const baseSpO2 = 98;
  const spo2 = Math.round(baseSpO2 + (Math.sin(frame / 20) > 0 ? 0 : -1));

  const steps = 3450 + Math.floor(frame / 5);
  const calories = 210 + Math.floor(frame / 15);

  return (
    <AbsoluteFill
      style={{ opacity }}
      className="flex flex-col items-center justify-center p-20 bg-transparent"
    >
      {/* Macro Typography Background */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] overflow-hidden"
        style={{
          transform: `translateX(${interpolate(frame, [0, 240], [100, -100])}px)`,
        }}
      >
        <h1 className="text-[250px] font-black whitespace-nowrap text-slate-900 tracking-tighter">
          WORKOUT
        </h1>
      </div>
      {/* Title */}
      <Interactive.Div
        name="Title"
        className="absolute top-24 text-center z-10 w-full px-20"
      >
        <h1 className="text-7xl leading-tight font-bold font-heading text-slate-900 tracking-tight drop-shadow-md">
          <AnimatedText text="Theo dõi Tập luyện (Active Mode)" delay={5} />
        </h1>
        <p className="text-4xl text-slate-600 mt-6 font-medium tracking-wide">
          <AnimatedText
            text="Nhịp tim, SpO2 & Mức độ tiêu thụ Calo"
            delay={15}
          />
        </p>
      </Interactive.Div>
      {/* Radial Layout */}
      <div className="flex items-center justify-center w-full max-w-7xl mt-48 relative z-10 h-[600px]">
        {/* Orbiting / Flanking Cards */}
        <Interactive.Div
          name="SpO2 Card"
          className="absolute left-10 top-1/2 -translate-y-1/2 w-96"
          style={{
            translate: "-70.9px -154px",
          }}
        >
          <DataCard
            title="SpO2"
            value={spo2}
            unit="%"
            icon={<Droplets size={48} />}
            colorClass="text-cyan-500"
            delay={25}
          />
        </Interactive.Div>

        {/* Central Heart Rate */}
        <Interactive.Div
          name="Heart Rate Center"
          className="absolute z-20 flex flex-col items-center justify-center w-[400px] h-[400px] rounded-full bg-white/80 backdrop-blur-2xl shadow-[0_30px_60px_-15px_rgba(225,29,72,0.4)] border-2 border-slate-200"
          style={{ scale: 1 + Math.sin(frame / 5) * 0.04 }}
        >
          <div className="absolute inset-0 rounded-full border-[6px] border-rose-500/20" />
          <HeartPulse size={80} className="text-rose-500 mb-4" />
          <span
            className="text-[140px] font-black leading-none text-rose-500 tracking-tighter"
            style={{ textShadow: "0 0 40px rgba(244,63,94,0.5)" }}
          >
            {bpm}
          </span>
          <span className="text-3xl text-slate-600 font-bold tracking-widest mt-4">
            BPM
          </span>
        </Interactive.Div>

        <Interactive.Div
          name="Steps Card"
          className="absolute right-10 top-[15%] w-96"
          style={{
            translate: "24.3px -127.7px",
          }}
        >
          <DataCard
            title="Bước chân"
            value={steps}
            icon={<Footprints size={48} />}
            colorClass="text-emerald-500"
            delay={35}
          />
        </Interactive.Div>

        <Interactive.Div
          name="Calories Card"
          className="absolute right-10 bottom-[15%] w-96"
          style={{
            translate: "28.3px 79.1px",
          }}
        >
          <DataCard
            title="Calories"
            value={calories}
            unit="kcal"
            icon={<Flame size={48} />}
            colorClass="text-orange-500"
            delay={45}
          />
        </Interactive.Div>
      </div>
    </AbsoluteFill>
  );
};
