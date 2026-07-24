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

  // Scale up the logo
  const logoScale = spring({
    frame: frame - 10,
    fps,
    config: { damping: 10, mass: 1.5 },
  });

  // Staggered tech stack icons
  const tech1 = spring({ frame: frame - 30, fps });
  const tech2 = spring({ frame: frame - 40, fps });

  // Global scene opacity
  const opacity = interpolate(frame, [0, 15, 165, 180], [0, 1, 1, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{ opacity }}
      className="flex flex-col items-center justify-center p-20 bg-transparent"
    >
      {/* Cinematic Glowing Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-500/20 via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-blue-500/20 via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none" />
      {/* Big Logo / Name */}
      <Interactive.Div
        name="Logo"
        style={{ scale: logoScale }}
        className="text-center mt-20"
      >
        <h1 className="text-[140px] font-light font-heading text-slate-900 tracking-tighter leading-none drop-shadow-xl relative z-10">
          Health
          <span className="font-bold text-transparent bg-clip-text bg-gradient-to-br from-cyan-400 to-blue-500">
            Sense
          </span>
        </h1>
        <p className="text-3xl text-slate-600 mt-6 tracking-[0.2em] font-medium uppercase">
          <AnimatedText text="Hệ sinh thái Sức khỏe Thông minh" delay={20} />
        </p>
      </Interactive.Div>
      {/* Team & Partnership */}
      <Interactive.Div
        name="Team and IUH"
        className="flex flex-col items-center mt-20 w-full max-w-6xl"
      >
        <div
          style={{
            scale: interpolate(tech1, [0, 1], [0.8, 1]),
            opacity: tech1,
          }}
          className="flex flex-col items-center mb-16 w-full"
        >
          <span className="text-3xl text-slate-600 font-medium uppercase tracking-widest mb-8">
            Nhóm Phát triển
          </span>
          <div className="grid grid-cols-2 gap-8 relative z-10">
            {[
              {
                name: "Huỳnh Đức Phú",
                color: "bg-cyan-500",
                glow: "rgba(6,182,212,0.8)",
              },
              {
                name: "Lê Trần Gia Huy",
                color: "bg-blue-500",
                glow: "rgba(59,130,246,0.8)",
              },
              {
                name: "Phạm Ngọc Hùng",
                color: "bg-indigo-500",
                glow: "rgba(99,102,241,0.8)",
              },
              {
                name: "Đặng Nguyễn Tiến Phát",
                color: "bg-rose-500",
                glow: "rgba(244,63,94,0.8)",
              },
            ].map((member) => (
              <div
                key={member.name}
                className="px-12 py-6 w-[520px] bg-white/80 backdrop-blur-2xl border border-slate-200 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.2)] flex items-center space-x-6 transition-transform"
              >
                <div
                  className={`w-4 h-4 rounded-full ${member.color} shrink-0`}
                  style={{ boxShadow: `0 0 15px ${member.glow}` }}
                />
                <span className="text-3xl font-bold text-slate-900 whitespace-nowrap">
                  {member.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            scale: interpolate(tech2, [0, 1], [0.8, 1]),
            opacity: tech2,
          }}
          className="flex items-center space-x-10 bg-white/80 backdrop-blur-2xl border border-cyan-500/30 shadow-[0_20px_40px_-15px_rgba(6,182,212,0.3)] px-16 py-8 rounded-[3rem] relative z-10"
        >
          <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center p-3 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.3)] border border-slate-200 relative overflow-hidden">
            <Img
              src={staticFile("iuh-logo.png")}
              alt="IUH Logo"
              className="w-full h-full object-contain"
            />
            <div className="absolute inset-0 rounded-full border border-slate-200/50 mix-blend-overlay"></div>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl text-cyan-400 font-semibold uppercase tracking-widest mb-2">
              Hợp tác & Phát triển
            </span>
            <span className="text-5xl font-bold text-slate-900 font-heading">
              Đại học Công nghiệp TP.HCM (IUH)
            </span>
          </div>
        </div>
      </Interactive.Div>
      {/* CTA Button (Mock) */}
      <Interactive.Div
        name="Button"
        style={{
          opacity: interpolate(frame, [70, 90], [0, 1]),
          translate: "0px -36.5px",
        }}
        className="mt-20 px-20 py-8 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full text-4xl font-bold text-slate-900 shadow-[0_20px_40px_-15px_rgba(6,182,212,0.5)] border border-cyan-400/50 cursor-pointer relative z-10"
      >
        <span className="drop-shadow-md">Trải nghiệm ngay</span>
      </Interactive.Div>
    </AbsoluteFill>
  );
};
