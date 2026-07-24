import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Interactive } from 'remotion';
import { Stethoscope, Video, User, PhoneOff, Mic, Activity } from 'lucide-react';
import { AnimatedText } from '../ui/AnimatedText';

export const Scene5_Telemedicine: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Scene duration is 240 frames. Fade in 0-15, Fade out 225-240
  const opacity = interpolate(frame, [0, 15, 225, 240], [0, 1, 1, 0], { extrapolateRight: 'clamp' });

  const mainScale = spring({ frame: frame - 10, fps, config: { damping: 14 } });
  
  // Phase Opacities
  const isConnecting = frame < 100;
  const connectingOpacity = interpolate(frame, [80, 100], [1, 0], { extrapolateRight: 'clamp' });
  const connectedOpacity = interpolate(frame, [90, 110], [0, 1], { extrapolateLeft: 'clamp' });

  // Radar Animation
  const rotation = (frame * 6) % 360;
  const pingScale1 = ((frame % 60) / 60) * 1.5 + 1; // 1 to 2.5
  const pingOpacity1 = 1 - ((frame % 60) / 60);
  const pingScale2 = (((frame + 30) % 60) / 60) * 1.5 + 1; 
  const pingOpacity2 = 1 - (((frame + 30) % 60) / 60);

  return (
    <AbsoluteFill style={{ opacity }} className="flex flex-col items-center justify-center bg-transparent">
      
      {/* Title */}
      <Interactive.Div name="Title" className="absolute top-24 text-center z-10 w-full px-20">
        <h1 className="text-7xl leading-tight font-bold font-heading text-slate-900 tracking-tight drop-shadow-md">
          <AnimatedText text="Bác sĩ Từ xa (Telemedicine)" delay={5} />
        </h1>
        <p className="text-4xl text-slate-600 mt-6 font-medium tracking-wide">
          <AnimatedText text="Tư vấn y tế chuyên sâu thông qua dữ liệu nhịp tim thực tế" delay={15} />
        </p>
      </Interactive.Div>

      <div className="flex w-full max-w-[1400px] h-[600px] mt-40 relative z-10">
        <Interactive.Div name="Telemedicine UI" style={{ scale: mainScale }} className="w-full h-full bg-white/80 backdrop-blur-2xl border border-slate-200 rounded-[4rem] shadow-[0_30px_60px_-15px_rgba(6,182,212,0.3)] flex flex-col items-center justify-center p-16 relative text-slate-100">
          {/* Phase 1: Connecting */}
          <div 
            className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 backdrop-blur-xl rounded-[4rem] border border-slate-200 z-20" 
            style={{ opacity: connectingOpacity, display: isConnecting ? 'flex' : 'none' }}
          >
             <div className="relative flex items-center justify-center w-64 h-64">
                {/* Radar Waves */}
                <div className="absolute w-40 h-40 border-4 border-cyan-400 rounded-full" style={{ scale: pingScale1, opacity: pingOpacity1 }}></div>
                <div className="absolute w-40 h-40 border-4 border-cyan-400 rounded-full" style={{ scale: pingScale2, opacity: pingOpacity2 }}></div>
                
                {/* Spinner */}
                <div className="w-40 h-40 rounded-full border-[8px] border-cyan-900/50 flex items-center justify-center relative shadow-2xl bg-white z-10">
                   <div className="w-full h-full rounded-full border-t-[8px] border-cyan-400 absolute top-0 left-0" style={{ transform: `rotate(${rotation}deg)` }}></div>
                   <Stethoscope size={72} className="text-cyan-400" style={{ scale: 1 + Math.sin(frame/5)*0.1 }} />
                </div>
             </div>
             <h3 className="text-5xl font-black text-slate-900 mt-16 font-heading drop-shadow-md">Đang kết nối tới Bác sĩ...</h3>
             <p className="text-2xl text-slate-600 mt-6 font-medium">Hệ thống đang truyền tải hồ sơ bệnh án và nhịp tim AFib</p>
          </div>

          {/* Phase 2: Connected (Existing UI) */}
          <div className="flex-1 flex flex-col justify-between w-full h-full relative z-10" style={{ opacity: connectedOpacity }}>
            
            {/* Connection Visualization (Top) */}
            <div className="flex items-center justify-between w-full px-20 relative">
               <div className="flex flex-col items-center relative z-10">
                  <div className="w-32 h-32 rounded-full bg-white flex items-center justify-center border-4 border-rose-500/40 shadow-[0_0_30px_rgba(244,63,94,0.3)]">
                     <User size={56} className="text-rose-400" />
                  </div>
                  <span className="text-3xl font-bold text-slate-900 mt-6 drop-shadow-md">Người bệnh</span>
               </div>
               
               {/* Pulsing Connection Line */}
               <div className="flex-1 flex items-center justify-center relative h-12 -mx-8 z-0">
                  <div className="absolute w-full h-3 bg-slate-800 rounded-full border border-slate-200"></div>
                  {/* Moving Data Packets */}
                  <div className="w-6 h-6 rounded-full bg-cyan-400 absolute shadow-[0_0_20px_rgba(34,211,238,0.8)]" style={{ left: `${(frame % 60) / 60 * 100}%` }}></div>
                  <div className="w-6 h-6 rounded-full bg-cyan-400 absolute shadow-[0_0_20px_rgba(34,211,238,0.8)]" style={{ left: `${((frame + 30) % 60) / 60 * 100}%` }}></div>
               </div>

               <div className="flex flex-col items-center relative z-10">
                  <div className="w-32 h-32 rounded-full bg-cyan-900/40 flex items-center justify-center border-4 border-cyan-400/50 shadow-[0_0_40px_rgba(6,182,212,0.4)]" style={{ scale: 1 + Math.sin(frame/10)*0.05 }}>
                     <Stethoscope size={56} className="text-cyan-400" />
                  </div>
                  <span className="text-3xl font-bold text-slate-900 mt-6 drop-shadow-md">Bác sĩ</span>
               </div>
            </div>

            {/* Video Call UI Mockup (Bottom) */}
            <div className="w-full bg-black/60 backdrop-blur-md rounded-[3rem] p-8 text-center shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] relative overflow-hidden h-64 flex flex-col items-center justify-end border-2 border-slate-200 mt-12">
              {/* Fake Video Feed Background */}
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-950 to-slate-900 flex items-center justify-center">
                 <Activity size={200} className="text-slate-800 opacity-50" />
                 <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cyan-900/30 to-transparent"></div>
              </div>
              
              {/* Controls */}
              <div className="flex space-x-10 z-10 mb-4">
                 <div className="w-20 h-20 rounded-full bg-slate-800 flex items-center justify-center border border-slate-200 shadow-lg cursor-pointer">
                    <Mic size={36} className="text-slate-600" />
                 </div>
                 <div className="w-20 h-20 rounded-full bg-rose-500 flex items-center justify-center shadow-[0_0_30px_rgba(244,63,94,0.6)] cursor-pointer">
                    <PhoneOff size={36} className="text-slate-900" />
                 </div>
                 <div className="w-20 h-20 rounded-full bg-cyan-500/20 flex items-center justify-center border border-cyan-500/50 cursor-pointer backdrop-blur-md">
                    <Video size={36} className="text-cyan-400" />
                 </div>
              </div>
              
              {/* Call Status */}
              <div className="absolute top-8 left-10 z-10 flex items-center space-x-4 bg-black/40 px-6 py-2 rounded-full backdrop-blur-sm">
                 <div className="w-4 h-4 rounded-full bg-rose-500 animate-pulse"></div>
                 <span className="text-slate-900 font-medium tracking-widest text-2xl">14:02</span>
              </div>

              {/* Data Overlay */}
              <div className="absolute top-8 right-10 z-10 flex flex-col items-end space-y-2">
                 <span className="text-cyan-400 font-bold text-2xl bg-black/40 px-4 py-1 rounded-md backdrop-blur-sm">BPM: 135</span>
                 <span className="text-rose-400 font-bold text-2xl bg-black/40 px-4 py-1 rounded-md backdrop-blur-sm">AFib Alert!</span>
              </div>
            </div>

          </div>
        </Interactive.Div>
      </div>

    </AbsoluteFill>
  );
};
