import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Interactive,
} from "remotion";
import { Activity, AlertTriangle, BrainCircuit } from "lucide-react";
import { AnimatedText } from "../ui/AnimatedText";
import { PPGWaveform } from "../ui/PPGWaveform";

export const Scene3_AIAFib: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Opacity of the whole scene
  const opacity = interpolate(frame, [0, 15, 225, 240], [0, 1, 1, 0], {
    extrapolateRight: "clamp",
  });

  // Alert shows up halfway
  const alertStartFrame = 120;
  const isAlerting = frame >= alertStartFrame;

  const alertScale = spring({
    frame: frame - alertStartFrame,
    fps,
    config: { damping: 10, mass: 1.5 },
  });

  const brainPulse = interpolate(Math.sin(frame / 5), [-1, 1], [0.4, 1]);
  const spinRotate = (frame * 4) % 360;

  return (
    <AbsoluteFill
      style={{ opacity }}
      className="flex flex-col items-center justify-center p-20"
    >
      {/* Darkened Background for Focus during Alert */}
      <div
        className="absolute inset-0 bg-white transition-opacity duration-1000 z-0 pointer-events-none"
        style={{ opacity: isAlerting ? 0.05 : 0 }}
      />
      {/* Title */}
      <Interactive.Div
        name="Title"
        className="absolute top-24 text-center z-10 w-full px-20"
      >
        <h1 className="text-7xl leading-tight font-bold font-heading text-slate-900 tracking-tight drop-shadow-md">
          <AnimatedText text="Cảnh báo AI (Đo Chủ động)" delay={5} />
        </h1>
        <p className="text-4xl text-slate-600 mt-6 font-medium tracking-wide">
          <AnimatedText
            text="Phân tích PPG thời gian thực phát hiện rung nhĩ"
            delay={15}
          />
        </p>
      </Interactive.Div>
      {/* Main Content */}
      <div className="flex flex-col items-center mt-40 w-full relative z-10">
        {/* Waveform */}
        <div
          className="w-full max-w-5xl relative p-12 transition-all duration-1000 bg-white/80 backdrop-blur-2xl rounded-[3rem] border border-slate-200"
          style={{
            boxShadow: isAlerting
              ? "0 30px 80px -15px rgba(225,29,72,0.6)"
              : undefined,
            borderColor: isAlerting ? "rgba(244,63,94,0.6)" : undefined,
          }}
        >
          <PPGWaveform
            colorClass={isAlerting ? "text-rose-500" : "text-blue-700"}
            isIrregular={isAlerting}
          />

          {/* AI Scanner Overlay */}
          <Interactive.Div
            name="AI Icon"
            className="absolute -top-8 -right-8 bg-white/80 backdrop-blur-xl rounded-full p-5 shadow-[0_20px_40px_-10px_rgba(29,78,216,0.6)] border border-blue-700/50"
            style={{
              translate: "4.1px -2px",
            }}
          >
            <div style={{ opacity: brainPulse }}>
              <BrainCircuit
                size={56}
                className="text-blue-700"
                style={{ filter: "drop-shadow(0 0 10px rgba(29,78,216,0.6))" }}
              />
            </div>
          </Interactive.Div>
        </div>

        {/* AI Processing Text / Alert */}
        <div className="h-48 mt-16 flex items-center justify-center w-full max-w-4xl overflow-visible">
          {!isAlerting ? (
            <div className="flex items-center space-x-6 text-blue-700 bg-blue-700/10 px-12 py-6 rounded-full border border-blue-700/30 shadow-[0_0_30px_rgba(29,78,216,0.15)]">
              <div style={{ rotate: `${spinRotate}deg` }}>
                <Activity size={48} />
              </div>
              <span className="text-4xl font-normal tracking-wide">
                AI đang phân tích tín hiệu...
              </span>
            </div>
          ) : (
            <Interactive.Div
              name="Alert Box"
              style={{
                transform: `translateY(${interpolate(alertScale, [0, 1], [-50, 0])}px) scale(${alertScale})`,
                opacity: alertScale,
                translate: "0px 46.6px",
              }}
              className="bg-rose-950/60 backdrop-blur-3xl border-2 border-rose-500/50 rounded-[3rem] p-12 flex flex-col items-center text-rose-400 shadow-[0_30px_60px_-15px_rgba(225,29,72,0.6)] w-full relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-rose-900/30 to-transparent" />
              <div className="flex items-center space-x-6 mb-6 relative z-10">
                <AlertTriangle
                  size={80}
                  className="text-rose-500"
                  style={{
                    filter: "drop-shadow(0 0 15px rgba(244,63,94,0.8))",
                  }}
                />
                <h3 className="text-6xl font-bold font-heading tracking-tight text-white drop-shadow">
                  PHÁT HIỆN RUNG NHĨ
                </h3>
              </div>
              <p className="text-3xl text-rose-50 mt-2 relative z-10 font-medium">
                Hệ thống ghi nhận dấu hiệu bất thường về nhịp tim.
              </p>
              <p className="text-2xl text-rose-300 mt-4 font-medium relative z-10">
                Dữ liệu đã được tự động lưu trữ và sẵn sàng gửi Bác sĩ.
              </p>
            </Interactive.Div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
