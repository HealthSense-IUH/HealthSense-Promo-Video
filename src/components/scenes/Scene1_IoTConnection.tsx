import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Interactive,
} from "remotion";
import { Smartphone, Watch, Bluetooth, User } from "lucide-react";
import { AnimatedText } from "../ui/AnimatedText";

export const Scene1_IoTConnection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Opacity of the whole scene
  const opacity = interpolate(frame, [0, 15, 135, 150], [0, 1, 1, 0], { extrapolateRight: 'clamp' });

  // Entrance animations
  const watchScale = spring({
    frame: frame - 15,
    fps,
    config: { damping: 12 },
  });
  const phoneScale = spring({
    frame: frame - 30,
    fps,
    config: { damping: 12 },
  });

  // Pulsing light on the watch (representing PPG infrared/red light)
  const pulse = (Math.sin(frame / 5) + 1) / 2; // 0 to 1
  const lightOpacity = interpolate(pulse, [0, 1], [0.3, 0.8]);

  // Wifi/BLE waves
  const waveOpacity = spring({
    frame: frame - 45,
    fps,
    config: { damping: 14 },
  });

  return (
    <AbsoluteFill
      style={{ opacity }}
      className="flex flex-col items-center justify-center p-20 bg-transparent"
    >
      {/* Title */}
      <Interactive.Div
        name="Title"
        className="absolute top-24 text-center z-10 w-full px-20"
      >
        <h1 className="text-7xl leading-tight font-bold font-heading text-slate-900 tracking-tight drop-shadow-md">
          <AnimatedText text="HealthSense" delay={5} />
        </h1>
        <p className="text-4xl text-slate-600 mt-6 font-medium tracking-wide">
          <AnimatedText text="Sức khỏe toàn diện từ thiết bị đến ứng dụng" delay={15} />
        </p>
      </Interactive.Div>
      {/* Horizontal Storytelling Flow */}
      <div className="flex items-center justify-between w-full max-w-7xl mt-56 relative z-10 h-96">

        {/* Left: The Human (IoT/PPG Source) */}
        <Interactive.Div name="Human Source" style={{ scale: watchScale }} className="flex flex-col items-center">
          <div className="w-64 h-64 rounded-full bg-white/80 backdrop-blur-xl flex flex-col items-center justify-center relative shadow-[0_20px_60px_-15px_rgba(225,29,72,0.3)] border border-slate-200 z-10">
            {/* Pulsing rings */}
            <div className="absolute inset-0 rounded-full border-2 border-rose-400 scale-[1.2]" style={{ opacity: pulse }} />
            <div className="absolute inset-0 rounded-full border-2 border-rose-300 scale-[1.4]" style={{ opacity: pulse * 0.5 }} />

            <User size={64} className="text-rose-400 mb-4" />
            <Watch size={80} className="text-slate-900" />
            <div className="absolute bottom-8 w-12 h-3 rounded-full bg-rose-500 shadow-[0_0_20px_rgba(244,63,94,1)]" style={{ opacity: lightOpacity }} />
          </div>
          <div className="mt-12 text-center">
            <h3 className="text-4xl font-bold font-heading text-slate-900">Thiết bị IoT</h3>
            <p className="text-2xl text-slate-600 mt-2 font-medium tracking-wide">Cảm biến PPG / Gia tốc</p>
          </div>
        </Interactive.Div>

        {/* Center: The Connection (BLE) */}
        <Interactive.Div name="BLE Connection" style={{ opacity: waveOpacity }} className="flex-1 flex flex-col items-center justify-center px-8 relative">

          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-700/30 to-transparent -translate-y-1/2 -z-10 blur-sm" />

          <div className="flex items-center w-full justify-between px-6">
            {/* Left flow dots */}
            <div className="flex space-x-5">
              {[1, 2, 3].map((i) => {
                const f = (frame - i * 5) % 45;
                return (
                  <div key={`l-${i}`} className="w-4 h-4 rounded-full bg-blue-700 shadow-[0_0_20px_rgba(29,78,216,0.6)]" style={{ opacity: interpolate(f, [0, 20, 45], [0, 1, 0], { extrapolateRight: 'clamp' }) }} />
                );
              })}
            </div>

            {/* Bluetooth Icon */}
            <div style={{ opacity: interpolate(Math.sin(frame / 6), [-1, 1], [0.6, 1]), filter: 'drop-shadow(0 0 25px rgba(29,78,216,0.6))' }} className="bg-white/80 backdrop-blur-md rounded-full p-5 border border-blue-700/50 shadow-xl relative mx-8">
              <div className="absolute inset-0 rounded-full border-[3px] border-blue-700 animate-ping opacity-60" />
              <Bluetooth size={64} className="text-blue-700 relative z-10" />
            </div>

            {/* Right flow dots */}
            <div className="flex space-x-5">
              {[4, 5, 6].map((i) => {
                const f = (frame - i * 5) % 45;
                return (
                  <div key={`r-${i}`} className="w-4 h-4 rounded-full bg-blue-700 shadow-[0_0_20px_rgba(29,78,216,0.6)]" style={{ opacity: interpolate(f, [0, 20, 45], [0, 1, 0], { extrapolateRight: 'clamp' }) }} />
                );
              })}
            </div>
          </div>

          <div className="mt-16 text-center bg-blue-700/10 border border-blue-700/30 px-10 py-3 rounded-full shadow-md">
            <span className="text-3xl font-bold text-blue-700 tracking-widest uppercase drop-shadow-sm">Bluetooth 5.0</span>
          </div>
        </Interactive.Div>

        {/* Right: The Application (Data Destination) */}
        <Interactive.Div name="Mobile App" style={{ scale: phoneScale }} className="flex flex-col items-center">
          <div className="w-64 h-64 rounded-[3rem] bg-white/80 backdrop-blur-xl flex flex-col items-center justify-center relative shadow-[0_20px_60px_-15px_rgba(6,182,212,0.3)] border border-slate-200 z-10">
            <Smartphone size={100} className="text-slate-900 relative z-10" />
            <div className="absolute right-0 top-0 w-48 h-48 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cyan-500/20 to-transparent rounded-full opacity-80 translate-x-1/4 -translate-y-1/4" />
          </div>
          <div className="mt-12 text-center">
            <h3 className="text-4xl font-bold font-heading text-slate-900">HealthSense App</h3>
            <p className="text-2xl text-slate-600 mt-2 font-medium tracking-wide">Đồng bộ Thời gian thực</p>
          </div>
        </Interactive.Div>

      </div>
    </AbsoluteFill>
  );
};
