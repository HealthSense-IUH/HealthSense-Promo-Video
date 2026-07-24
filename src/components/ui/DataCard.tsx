import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const DataCard: React.FC<{
  title: string;
  value: string | number;
  unit?: string;
  icon?: React.ReactNode;
  delay?: number;
  colorClass?: string;
}> = ({ title, value, unit, icon, delay = 0, colorClass = 'text-blue-500' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14 },
  });

  const scale = interpolate(progress, [0, 1], [0.8, 1]);
  const opacity = interpolate(progress, [0, 1], [0, 1]);

  return (
    <div
      className="bg-white/80 backdrop-blur-2xl border border-slate-200 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] rounded-[40px] p-10 flex flex-col justify-between relative overflow-hidden"
      style={{
        scale,
        opacity,
      }}
    >
      <div className="flex items-center space-x-5 mb-6">
        <div className={`p-5 rounded-[24px] bg-slate-100/80 shadow-sm border border-slate-200 ${colorClass}`}>
          {icon}
        </div>
        <h3 className="text-4xl font-bold font-heading text-slate-900">{title}</h3>
      </div>
      <div className="flex items-baseline space-x-3 mt-4">
        <span className={`text-[80px] leading-none font-black ${colorClass}`}>{value}</span>
        {unit && <span className="text-4xl text-slate-600 font-medium">{unit}</span>}
      </div>
    </div>
  );
};
