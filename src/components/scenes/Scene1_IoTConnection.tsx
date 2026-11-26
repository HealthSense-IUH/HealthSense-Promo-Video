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
  Smartphone,
  Watch,
  Bluetooth,
  Activity,
  ShieldCheck,
  Monitor,
} from "lucide-react";
import { AnimatedText } from "../ui/AnimatedText";

export const Scene1_IoTConnection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, 15, 135, 150], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const watchScale = spring({
    frame: frame - 12,
    fps,
    config: { damping: 13 },
  });
  const phoneScale = spring({
    frame: frame - 26,
    fps,
    config: { damping: 13 },
  });
  const waveOpacity = spring({
    frame: frame - 38,
    fps,
    config: { damping: 14 },
  });
  const badgeOpacity = spring({
    frame: frame - 52,
    fps,
    config: { damping: 14 },
  });

  const pulse = (Math.sin(frame / 5) + 1) / 2;
  const lightOpacity = interpolate(pulse, [0, 1], [0.35, 0.95]);

  return (
    <AbsoluteFill
      style={{ opacity }}
      className="flex flex-col items-center justify-center px-20 py-16 bg-transparent"
    >
      {/* Top Title */}
      <Interactive.Div
        name="Title"
        className="absolute top-16 text-center z-10 w-full px-20"
      >
        <div className="inline-flex items-center space-x-3 bg-blue-600/10 border border-blue-600/25 px-6 py-2 rounded-full mb-5">
          <Activity size={24} className="text-blue-600" />
          <span className="text-xl font-bold text-blue-700 tracking-widest uppercase">
            HealthSense Ecosystem 2026
          </span>
        </div>
        <h1 className="text-7xl leading-tight font-black font-heading text-slate-900 tracking-tight">
          <AnimatedText text="Kết nối Vòng tay IoT Thông minh" delay={5} />
        </h1>
        <p className="text-3xl text-slate-600 mt-4 font-medium tracking-wide">
          <AnimatedText
            text="Thu nhận sóng PPG & gia tốc IMU chống nhiễu cử động theo thời gian thực"
            delay={14}
          />
        </p>
      </Interactive.Div>

      {/* Main Horizontal Flow */}
      <div className="flex items-center justify-between w-full max-w-7xl mt-44 relative z-10">
        {/* Left: XIAO nRF52840 Sense Wearable */}
        <Interactive.Div
          name="Wearable Source"
          style={{ transform: `scale(${watchScale})` }}
          className="flex flex-col items-center w-[360px]"
        >
          <div className="w-64 h-64 rounded-full bg-white/95 backdrop-blur-xl flex flex-col items-center justify-center relative shadow-[0_24px_64px_-16px_rgba(225,29,72,0.28)] border border-slate-200 z-10">
            <div
              className="absolute inset-0 rounded-full border-2 border-rose-400"
              style={{
                transform: `scale(${1.15 + pulse * 0.12})`,
                opacity: 0.7 - pulse * 0.4,
              }}
            />
            <div
              className="absolute inset-0 rounded-full border-2 border-rose-300"
              style={{
                transform: `scale(${1.32 + pulse * 0.16})`,
                opacity: 0.45 - pulse * 0.3,
              }}
            />
            <Watch size={96} className="text-slate-900" />
            <div
              className="mt-4 px-4 py-1 rounded-full bg-rose-500 text-white text-sm font-bold tracking-wider uppercase shadow-[0_0_20px_rgba(244,63,94,0.8)]"
              style={{ opacity: lightOpacity }}
            >
              PPG • IMU
            </div>
          </div>
          <div className="mt-10 text-center">
            <h3 className="text-4xl font-bold font-heading text-slate-900">
              XIAO nRF52840
            </h3>
            <p className="text-2xl text-slate-600 mt-2 font-medium">
              Sàng lọc 75s • Cờ cử động IMU
            </p>
          </div>
        </Interactive.Div>

        {/* Center: BLE 5.0 Data Stream */}
        <Interactive.Div
          name="BLE Connection"
          style={{ opacity: waveOpacity }}
          className="flex-1 flex flex-col items-center justify-center px-6 relative"
        >
          <div className="absolute top-1/2 left-6 right-6 h-1.5 bg-gradient-to-r from-rose-300/40 via-blue-600/50 to-cyan-400/40 -translate-y-1/2 rounded-full" />

          <div className="flex items-center w-full justify-between px-6 relative z-10">
            <div className="flex space-x-5">
              {[0, 1, 2].map((i) => {
                const f = (frame + i * 10) % 36;
                return (
                  <div
                    key={`l-${i}`}
                    className="w-4 h-4 rounded-full bg-blue-600 shadow-[0_0_16px_rgba(37,99,235,0.7)]"
                    style={{
                      opacity: interpolate(f, [0, 16, 36], [0.15, 1, 0.15]),
                    }}
                  />
                );
              })}
            </div>

            <div className="bg-white rounded-full p-6 border-2 border-blue-600/40 shadow-[0_20px_50px_-10px_rgba(37,99,235,0.35)] relative mx-6">
              <Bluetooth size={62} className="text-blue-600 relative z-10" />
            </div>

            <div className="flex space-x-5">
              {[3, 4, 5].map((i) => {
                const f = (frame + i * 10) % 36;
                return (
                  <div
                    key={`r-${i}`}
                    className="w-4 h-4 rounded-full bg-cyan-500 shadow-[0_0_16px_rgba(6,182,212,0.7)]"
                    style={{
                      opacity: interpolate(f, [0, 16, 36], [0.15, 1, 0.15]),
                    }}
                  />
                );
              })}
            </div>
          </div>

          <div className="mt-14 bg-blue-600/10 border border-blue-600/25 px-9 py-3 rounded-full">
            <span className="text-2xl font-bold text-blue-700 tracking-widest uppercase">
              Bluetooth Low Energy 5.0
            </span>
          </div>
        </Interactive.Div>

        {/* Right: Mobile + Web Portal */}
        <Interactive.Div
          name="HealthSense Platform"
          style={{ transform: `scale(${phoneScale})` }}
          className="flex flex-col items-center w-[360px]"
        >
          <div className="w-64 h-64 rounded-[3rem] bg-white/95 backdrop-blur-xl flex items-center justify-center relative shadow-[0_24px_64px_-16px_rgba(8,145,178,0.28)] border border-slate-200 z-10 space-x-3">
            <Smartphone size={84} className="text-slate-900" />
            <Monitor size={64} className="text-cyan-600" />
          </div>
          <div className="mt-10 text-center">
            <h3 className="text-4xl font-bold font-heading text-slate-900">
              Mobile & Web App
            </h3>
            <p className="text-2xl text-slate-600 mt-2 font-medium">
              Đồng bộ Đám mây Thời gian thực
            </p>
          </div>
        </Interactive.Div>
      </div>

      {/* Bottom Spec Strip */}
      <div
        style={{ opacity: badgeOpacity }}
        className="absolute bottom-14 flex items-center space-x-8 bg-white/85 backdrop-blur-xl border border-slate-200 px-10 py-4 rounded-full shadow-lg"
      >
        <div className="flex items-center space-x-2.5 text-slate-700 text-2xl font-semibold">
          <ShieldCheck size={28} className="text-emerald-600" />
          <span>Lọc nhiễu chuyển động bằng IMU</span>
        </div>
        <span className="text-slate-300 text-2xl">|</span>
        <span className="text-slate-700 text-2xl font-semibold">
          Đo chủ động 75 giây chuẩn sàng lọc
        </span>
      </div>
    </AbsoluteFill>
  );
};
