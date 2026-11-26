import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Interactive,
  Img,
  staticFile,
} from "remotion";
import { AnimatedText } from "../ui/AnimatedText";

export const Scene6_Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({
    frame: frame - 8,
    fps,
    config: { damping: 12, mass: 1.2 },
  });
  const pillarsAnim = spring({ frame: frame - 22, fps, config: { damping: 14 } });
  const teamAnim = spring({ frame: frame - 34, fps, config: { damping: 14 } });
  const iuhAnim = spring({ frame: frame - 46, fps, config: { damping: 14 } });

  const opacity = interpolate(frame, [0, 15, 180, 195], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{ opacity }}
      className="flex flex-col items-center justify-center px-20 py-14 bg-transparent"
    >
      {/* Ambient Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-500/15 via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-blue-600/15 via-transparent to-transparent pointer-events-none" />

      {/* Brand Wordmark */}
      <Interactive.Div
        name="Logo"
        style={{ transform: `scale(${logoScale})` }}
        className="text-center"
      >
        <h1 className="text-[128px] font-light font-heading text-slate-900 tracking-tighter leading-none relative z-10">
          Health
          <span className="font-black text-transparent bg-clip-text bg-gradient-to-br from-cyan-500 to-blue-600">
            Sense
          </span>
        </h1>
        <p className="text-3xl text-slate-600 mt-4 tracking-[0.16em] font-semibold uppercase">
          <AnimatedText
            text="Sàng lọc Rung nhĩ AI & Chăm sóc Sức khỏe Toàn diện"
            delay={16}
          />
        </p>
      </Interactive.Div>

      {/* 4 Core Pillars Strip */}
      <div
        style={{
          opacity: pillarsAnim,
          transform: `translateY(${interpolate(pillarsAnim, [0, 1], [16, 0])}px)`,
        }}
        className="flex items-center space-x-5 mt-8"
      >
        {[
          { text: "IoT Wearable", cls: "bg-rose-50 text-rose-700 border-rose-200" },
          { text: "AI AFib V6", cls: "bg-blue-50 text-blue-700 border-blue-200" },
          { text: "Running & Nutrition", cls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
          { text: "1-on-1 Telemedicine", cls: "bg-cyan-50 text-cyan-700 border-cyan-200" },
        ].map((pill) => (
          <span
            key={pill.text}
            className={`px-6 py-2 rounded-full border text-xl font-bold ${pill.cls}`}
          >
            {pill.text}
          </span>
        ))}
      </div>

      {/* Team Members */}
      <Interactive.Div
        name="Team and IUH"
        className="flex flex-col items-center mt-10 w-full max-w-6xl"
      >
        <div
          style={{
            transform: `scale(${interpolate(teamAnim, [0, 1], [0.9, 1])})`,
            opacity: teamAnim,
          }}
          className="flex flex-col items-center mb-10 w-full"
        >
          <span className="text-2xl text-slate-500 font-bold uppercase tracking-widest mb-5">
            Nhóm Phát triển
          </span>
          <div className="grid grid-cols-2 gap-6 relative z-10">
            {[
              { name: "Huỳnh Đức Phú", color: "bg-cyan-500" },
              { name: "Lê Trần Gia Huy", color: "bg-blue-600" },
              { name: "Phạm Ngọc Hùng", color: "bg-indigo-500" },
              { name: "Đặng Nguyễn Tiến Phát", color: "bg-rose-500" },
            ].map((member) => (
              <div
                key={member.name}
                className="px-10 py-4 w-[480px] bg-white/90 backdrop-blur-xl border border-slate-200 rounded-full shadow-md flex items-center space-x-5"
              >
                <div className={`w-4 h-4 rounded-full ${member.color} shrink-0`} />
                <span className="text-3xl font-bold text-slate-900 whitespace-nowrap">
                  {member.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* IUH Partnership */}
        <div
          style={{
            transform: `scale(${interpolate(iuhAnim, [0, 1], [0.9, 1])})`,
            opacity: iuhAnim,
          }}
          className="flex items-center space-x-8 bg-white/92 backdrop-blur-xl border border-cyan-500/30 shadow-[0_20px_40px_-15px_rgba(8,145,178,0.22)] px-14 py-6 rounded-[2.5rem] relative z-10"
        >
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center p-2.5 shadow-md border border-slate-200 overflow-hidden">
            <Img
              src={staticFile("iuh-logo.png")}
              alt="IUH Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xl text-cyan-600 font-bold uppercase tracking-widest mb-1">
              Đồ án Thực hiện tại
            </span>
            <span className="text-4xl font-black text-slate-900 font-heading">
              Đại học Công nghiệp TP.HCM (IUH)
            </span>
          </div>
        </div>
      </Interactive.Div>

      {/* CTA Button (High Contrast White Text) */}
      <Interactive.Div
        name="CTA Button"
        style={{
          opacity: interpolate(frame, [62, 82], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
        className="mt-10 px-16 py-5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full text-3xl font-black text-white shadow-[0_20px_44px_-12px_rgba(37,99,235,0.55)] border border-cyan-300/40 relative z-10"
      >
        Trải nghiệm HealthSense ngay
      </Interactive.Div>
    </AbsoluteFill>
  );
};
