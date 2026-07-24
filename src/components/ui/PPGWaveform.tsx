import React from 'react';
import { useCurrentFrame, random } from 'remotion';

export const PPGWaveform: React.FC<{
  colorClass?: string;
  isIrregular?: boolean;
}> = ({ colorClass = 'text-red-500', isIrregular = false }) => {
  const frame = useCurrentFrame();

  // Create an SVG path for a continuous wave
  // Normal wave: regular heartbeat
  // Irregular: noisy/erratic heartbeat (AFib simulation)
  
  const width = 800;
  const height = 200;
  const midY = height / 2;

  let path = `M 0 ${midY}`;
  for (let x = 0; x < width; x += 5) {
    const timeX = x + frame * 5; // Move left
    let y = midY;
    
    // Simulate heart beat complex (QRS-like but for PPG)
    const beatPhase = (timeX % 200) / 200;
    
    if (!isIrregular) {
      if (beatPhase > 0.8 && beatPhase < 0.9) {
        y = midY - Math.sin((beatPhase - 0.8) * Math.PI * 10) * 80;
      }
    } else {
      // Irregular, smaller random peaks simulating AFib
      if (beatPhase > 0.6 && beatPhase < 0.9) {
        y = midY - Math.sin((beatPhase - 0.6) * Math.PI * 5) * (random(x) * 50 + 30);
      }
      y += (random(x + 1) - 0.5) * 15; // Noise
    }
    
    path += ` L ${x} ${y}`;
  }

  return (
    <div className={`w-full max-w-4xl h-[200px] bg-white/60 backdrop-blur-xl rounded-[2rem] overflow-hidden border border-slate-200 flex items-center shadow-[inset_0_0_40px_rgba(0,0,0,0.5)] relative`}>
      {/* Grid lines */}
      <div className="absolute inset-0" style={{ 
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
        backgroundSize: '20px 20px'
      }} />
      
      <svg width={width} height={height} className={`w-full h-full ${colorClass}`}>
        <path
          d={path}
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ filter: 'drop-shadow(0px 0px 5px currentColor)' }}
        />
      </svg>
      
      {/* Scan line effect */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white/50 shadow-[0_0_10px_white]"
        style={{
          left: `${(frame * 2) % 100}%`
        }}
      />
    </div>
  );
};
