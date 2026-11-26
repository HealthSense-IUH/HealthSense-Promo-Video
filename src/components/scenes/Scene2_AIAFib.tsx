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
  Activity,
  AlertTriangle,
  BrainCircuit,
  CheckCircle2,
  ShieldCheck,
  Layers,
} from "lucide-react";
import { AnimatedText } from "../ui/AnimatedText";
import { PPGWaveform } from "../ui/PPGWaveform";

export const Scene2_AIAFib: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, 15, 240, 255], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const alertStartFrame = 128;
  const isAlerting = frame >= alertStartFrame;

  const alertScale = spring({
    frame: frame - alertStartFrame,
    fps,
    config: { damping: 12, mass: 1.1 },
  });

  const step1Done = frame >= 30;
  const step2Done = frame >= 70;
  const step3Done = frame >= 105;

  const bpmDisplay = isAlerting
    ? Math.round(134 + Math.sin(frame / 3) * 14)
    : Math.round(74 + Math.sin(frame / 10) * 3);

  return (
    <AbsoluteFill
      style={{ opacity }}
      className="flex flex-col items-center justify-center px-20 py-14 bg-transparent"
    >
      {/* Subtle alert aura */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: interpolate(
            frame,
            [alertStartFrame - 8, alertStartFrame + 12],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          ),
          background:
            "radial-gradient(circle at 50% 60%, rgba(225,29,72,0.12), transparent 65%)",
        }}
      />

      {/* Title */}
      <Interactive.Div
        name="Title"
        className="absolute top-14 text-center z-10 w-full px-20"
      >
        <div className="inline-flex items-center space-x-3 bg-rose-600/10 border border-rose-600/25 px-6 py-2 rounded-full mb-4">
          <BrainCircuit size={24} className="text-rose-600" />
          <span className="text-xl font-bold text-rose-700 tracking-widest uppercase">
            HealthSense AI • Mô hình Stacking V6
          </span>
        </div>
        <h1 className="text-7xl leading-tight font-black font-heading text-slate-900 tracking-tight">
          <AnimatedText text="Phát hiện & Cảnh báo Rung nhĩ (AFib)" delay={5} />
        </h1>
        <p className="text-3xl text-slate-600 mt-3 font-medium">
          <AnimatedText
            text="Cổng chất lượng SQI • Cửa sổ trượt 30s / bước 10s • Quy tắc bền vững thời gian"
            delay={14}
          />
        </p>
      </Interactive.Div>

      {/* Main Content */}
      <div className="flex flex-col items-center mt-40 w-full max-w-6xl relative z-10">
        {/* Top Row: Waveform + Live HR */}
        <div
          className="w-full p-8 bg-white/92 backdrop-blur-2xl rounded-[2.75rem] border-2"
          style={{
            borderColor: isAlerting
              ? "rgba(225,29,72,0.65)"
              : "rgba(226,232,240,0.95)",
            boxShadow: isAlerting
              ? "0 28px 70px -18px rgba(225,29,72,0.35)"
              : "0 24px 60px -20px rgba(15,23,42,0.12)",
          }}
        >
          <div className="flex items-center justify-between mb-5 px-2">
            <div className="flex items-center space-x-4">
              <div
                className={`p-3.5 rounded-2xl ${
                  isAlerting
                    ? "bg-rose-100 text-rose-600"
                    : "bg-blue-100 text-blue-600"
                }`}
              >
                <Activity size={34} />
              </div>
              <div>
                <h3 className="text-3xl font-bold font-heading text-slate-900">
                  Tín hiệu PPG Thời gian thực
                </h3>
                <p className="text-xl text-slate-500 font-medium">
                  {isAlerting
                    ? "Phát hiện chuỗi nhịp RR không đều bền vững qua nhiều cửa sổ"
                    : "Đang quét tín hiệu nhịp xoang và kiểm định SQI..."}
                </p>
              </div>
            </div>

            <div className="flex items-baseline space-x-2 bg-slate-50 border border-slate-200 px-6 py-3 rounded-2xl">
              <span
                className={`text-5xl font-black ${
                  isAlerting ? "text-rose-600" : "text-slate-900"
                }`}
              >
                {bpmDisplay}
              </span>
              <span className="text-xl font-bold text-slate-500">BPM</span>
            </div>
          </div>

          <PPGWaveform
            colorClass={isAlerting ? "text-rose-400" : "text-cyan-400"}
            isIrregular={isAlerting}
            showWindowOverlay
          />

          {/* 3-Stage AI Pipeline Pills */}
          <div className="grid grid-cols-3 gap-4 mt-6">
            {[
              {
                label: "1. Cổng SQI & Lọc nhiễu IMU",
                done: step1Done,
                icon: <ShieldCheck size={24} />,
              },
              {
                label: "2. Cửa sổ 30s / Bước 10s",
                done: step2Done,
                icon: <Layers size={24} />,
              },
              {
                label: "3. Stacking V6 + Temporal Rule",
                done: step3Done,
                icon: <BrainCircuit size={24} />,
              },
            ].map((stage) => (
              <div
                key={stage.label}
                className={`flex items-center justify-between px-5 py-3.5 rounded-2xl border text-xl font-bold ${
                  stage.done
                    ? isAlerting
                      ? "bg-rose-50 border-rose-200 text-rose-700"
                      : "bg-emerald-50 border-emerald-200 text-emerald-700"
                    : "bg-slate-50 border-slate-200 text-slate-400"
                }`}
              >
                <div className="flex items-center space-x-3">
                  {stage.icon}
                  <span>{stage.label}</span>
                </div>
                {stage.done && <CheckCircle2 size={22} />}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Status / High-Contrast AFib Alert Banner */}
        <div className="h-44 mt-8 flex items-center justify-center w-full">
          {!isAlerting ? (
            <div className="flex items-center space-x-5 text-blue-700 bg-blue-50 px-12 py-6 rounded-full border border-blue-200 shadow-md">
              <BrainCircuit size={44} />
              <span className="text-3xl font-bold tracking-wide">
                AI Stacking V6 đang phân tích nhịp tim...
              </span>
            </div>
          ) : (
            <Interactive.Div
              name="AFib Alert Card"
              style={{
                transform: `translateY(${interpolate(alertScale, [0, 1], [30, 0])}px) scale(${alertScale})`,
                opacity: alertScale,
              }}
              className="w-full bg-gradient-to-r from-rose-600 to-red-700 rounded-[2.25rem] px-12 py-7 flex items-center justify-between text-white shadow-[0_28px_60px_-15px_rgba(225,29,72,0.55)] border border-rose-400/50"
            >
              <div className="flex items-center space-x-6">
                <div className="p-4 bg-white/15 rounded-2xl border border-white/25">
                  <AlertTriangle size={56} className="text-amber-300" />
                </div>
                <div>
                  <div className="flex items-center space-x-3">
                    <span className="px-3 py-1 rounded-full bg-white/20 text-sm font-black uppercase tracking-widest">
                      Cảnh báo Rung nhĩ
                    </span>
                    <span className="text-rose-100 text-xl font-semibold">
                      Xác suất AFib cao • 3/3 cửa sổ dương tính
                    </span>
                  </div>
                  <h3 className="text-5xl font-black font-heading tracking-tight mt-1">
                    PHÁT HIỆN DẤU HIỆU RUNG NHĨ
                  </h3>
                  <p className="text-2xl text-rose-100 mt-1 font-medium">
                    Đã tự động lưu Hồ sơ sức khỏe & sẵn sàng chia sẻ cho Bác sĩ
                  </p>
                </div>
              </div>
            </Interactive.Div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
