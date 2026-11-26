import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const DataCard: React.FC<{
  title: string;
  value: string | number;
  unit?: string;
  subtitle?: string;
  icon?: React.ReactNode;
  delay?: number;
  colorClass?: string;
  badgeBgClass?: string;
}> = ({
  title,
  value,
  unit,
  subtitle,
  icon,
  delay = 0,
  colorClass = "text-blue-600",
  badgeBgClass = "bg-blue-50 border-blue-100",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14 },
  });

  const scale = interpolate(progress, [0, 1], [0.88, 1]);
  const opacity = interpolate(progress, [0, 1], [0, 1]);
  const translateY = interpolate(progress, [0, 1], [24, 0]);

  return (
    <div
      className="bg-white/90 backdrop-blur-2xl border border-slate-200/90 shadow-[0_24px_48px_-18px_rgba(15,23,42,0.14)] rounded-[36px] p-8 flex flex-col justify-between relative overflow-hidden"
      style={{
        transform: `translateY(${translateY}px) scale(${scale})`,
        opacity,
      }}
    >
      <div className="flex items-center space-x-4 mb-4">
        <div
          className={`p-4 rounded-[20px] border shadow-xs ${badgeBgClass} ${colorClass}`}
        >
          {icon}
        </div>
        <h3 className="text-3xl font-bold font-heading text-slate-800">
          {title}
        </h3>
      </div>
      <div className="flex items-baseline space-x-2 mt-2">
        <span
          className={`text-[68px] leading-none font-black tracking-tight ${colorClass}`}
        >
          {value}
        </span>
        {unit && (
          <span className="text-3xl text-slate-500 font-semibold">{unit}</span>
        )}
      </div>
      {subtitle && (
        <p className="text-xl text-slate-500 font-medium mt-3">{subtitle}</p>
      )}
    </div>
  );
};
