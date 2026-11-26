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
  Stethoscope,
  User,
  FileHeart,
  ClipboardCheck,
  MessageSquareHeart,
  CheckCircle2,
  Send,
} from "lucide-react";
import { AnimatedText } from "../ui/AnimatedText";

export const Scene5_Telemedicine: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, 15, 225, 240], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const mainScale = spring({
    frame: frame - 10,
    fps,
    config: { damping: 14 },
  });

  // Phase 1 (0..92): Smart Queue Dispatch -> Phase 2 (92..240): Live 1-on-1 Chat + Final Summary
  const connectingOpacity = interpolate(frame, [74, 94], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const connectedOpacity = interpolate(frame, [88, 108], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const summaryPop = spring({
    frame: frame - 148,
    fps,
    config: { damping: 14 },
  });

  const rotation = (frame * 6) % 360;
  const pingScale1 = ((frame % 50) / 50) * 1.4 + 1;
  const pingOpacity1 = 1 - (frame % 50) / 50;
  const pingScale2 = (((frame + 25) % 50) / 50) * 1.4 + 1;
  const pingOpacity2 = 1 - ((frame + 25) % 50) / 50;

  return (
    <AbsoluteFill
      style={{ opacity }}
      className="flex flex-col items-center justify-center px-20 py-14 bg-transparent"
    >
      {/* Title */}
      <Interactive.Div
        name="Title"
        className="absolute top-14 text-center z-10 w-full px-20"
      >
        <div className="inline-flex items-center space-x-3 bg-cyan-600/10 border border-cyan-600/25 px-6 py-2 rounded-full mb-4">
          <MessageSquareHeart size={24} className="text-cyan-700" />
          <span className="text-xl font-bold text-cyan-700 tracking-widest uppercase">
            1-on-1 Telemedicine & Care History
          </span>
        </div>
        <h1 className="text-7xl leading-tight font-black font-heading text-slate-900 tracking-tight">
          <AnimatedText text="Tư vấn Bác sĩ 1-1 & Hồ sơ Chăm sóc" delay={5} />
        </h1>
        <p className="text-3xl text-slate-600 mt-3 font-medium">
          <AnimatedText
            text="Điều phối hàng đợi thông minh • Chia sẻ hồ sơ AFib • Tóm tắt cuối phiên chuẩn y khoa"
            delay={14}
          />
        </p>
      </Interactive.Div>

      <div className="flex w-full max-w-[1520px] h-[630px] mt-40 relative z-10">
        <Interactive.Div
          name="Telemedicine Workspace"
          style={{ transform: `scale(${mainScale})` }}
          className="w-full h-full bg-white/92 backdrop-blur-2xl border border-slate-200 rounded-[3rem] shadow-[0_28px_64px_-20px_rgba(8,145,178,0.28)] relative overflow-hidden"
        >
          {/* Phase 1: Smart Queue Dispatch */}
          {frame < 98 && (
            <div
              className="absolute inset-0 flex flex-col items-center justify-center bg-white/95 z-20 px-16"
              style={{ opacity: connectingOpacity }}
            >
              <div className="relative flex items-center justify-center w-56 h-56">
                <div
                  className="absolute w-36 h-36 border-4 border-cyan-400 rounded-full"
                  style={{
                    transform: `scale(${pingScale1})`,
                    opacity: pingOpacity1,
                  }}
                />
                <div
                  className="absolute w-36 h-36 border-4 border-blue-400 rounded-full"
                  style={{
                    transform: `scale(${pingScale2})`,
                    opacity: pingOpacity2,
                  }}
                />
                <div className="w-36 h-36 rounded-full border-[7px] border-cyan-100 flex items-center justify-center relative shadow-xl bg-white z-10">
                  <div
                    className="w-full h-full rounded-full border-t-[7px] border-cyan-500 absolute inset-0"
                    style={{ transform: `rotate(${rotation}deg)` }}
                  />
                  <Stethoscope size={64} className="text-cyan-600" />
                </div>
              </div>
              <h3 className="text-5xl font-black text-slate-900 mt-12 font-heading">
                Đang điều phối Bác sĩ Tim mạch...
              </h3>
              <p className="text-2xl text-slate-600 mt-4 font-medium">
                Tự động ghép nối hàng đợi & ủy quyền chia sẻ Hồ sơ PPG / Cảnh báo
                AFib
              </p>
            </div>
          )}

          {/* Phase 2: Active 1-on-1 Consultation Chat + Final Care Summary */}
          <div
            className="grid grid-cols-12 h-full w-full p-10 gap-8"
            style={{ opacity: connectedOpacity }}
          >
            {/* Left 7 cols: Real-time Chat */}
            <div className="col-span-7 bg-slate-50 border border-slate-200 rounded-[2.25rem] p-7 flex flex-col justify-between">
              {/* Chat Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 rounded-full bg-cyan-100 border-2 border-cyan-400 flex items-center justify-center text-cyan-700">
                    <Stethoscope size={34} />
                  </div>
                  <div>
                    <h4 className="text-3xl font-bold text-slate-900 font-heading">
                      BS. Chuyên khoa Tim mạch
                    </h4>
                    <div className="flex items-center space-x-2 text-emerald-600 text-lg font-bold">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      <span>Phiên tư vấn 1-1 đang hoạt động</span>
                    </div>
                  </div>
                </div>
                <span className="px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-lg font-bold">
                  WebSocket Realtime
                </span>
              </div>

              {/* Messages */}
              <div className="flex-1 flex flex-col justify-center space-y-4 my-4">
                {/* Shared AFib Record Attachment */}
                <div className="self-end bg-rose-50 border border-rose-200 rounded-2xl px-5 py-3.5 flex items-center space-x-4 max-w-[85%]">
                  <FileHeart size={32} className="text-rose-600 shrink-0" />
                  <div>
                    <div className="text-lg font-bold text-rose-700">
                      Đã chia sẻ Hồ sơ PPG • Cảnh báo AFib
                    </div>
                    <div className="text-base text-slate-600 font-medium">
                      Nhịp tim: 134 BPM • 3/3 cửa sổ dương tính
                    </div>
                  </div>
                </div>

                {/* Patient message */}
                <div className="self-end bg-blue-600 text-white rounded-3xl rounded-br-md px-6 py-4 max-w-[80%] flex items-center space-x-3">
                  <User size={24} className="shrink-0 text-blue-100" />
                  <span className="text-2xl font-medium">
                    Chào bác sĩ, em vừa đo thấy cảnh báo rung nhĩ và hơi hồi hộp.
                  </span>
                </div>

                {/* Doctor message */}
                <div className="self-start bg-white border border-slate-200 text-slate-800 rounded-3xl rounded-bl-md px-6 py-4 max-w-[88%] shadow-xs">
                  <span className="text-2xl font-medium">
                    Bác sĩ đã xem sóng PPG của bạn. Bạn hãy nghỉ ngơi ngay, đo
                    thêm ECG chuẩn 12 chuyển đạo và tuân theo hướng dẫn trong Tóm
                    tắt chăm sóc nhé.
                  </span>
                </div>
              </div>

              {/* Input bar */}
              <div className="flex items-center justify-between bg-white border border-slate-200 rounded-full px-6 py-3 text-slate-400 text-xl">
                <span>Nhập tin nhắn tư vấn trực tiếp...</span>
                <div className="p-2.5 rounded-full bg-blue-600 text-white">
                  <Send size={20} />
                </div>
              </div>
            </div>

            {/* Right 5 cols: Final Care Summary Card */}
            <div
              style={{
                transform: `translateY(${interpolate(summaryPop, [0, 1], [24, 0])}px) scale(${interpolate(summaryPop, [0, 1], [0.95, 1])})`,
                opacity: summaryPop,
              }}
              className="col-span-5 bg-gradient-to-br from-slate-900 to-blue-950 rounded-[2.25rem] p-8 text-white flex flex-col justify-between border border-blue-800/60 shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="p-3.5 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300">
                      <ClipboardCheck size={36} />
                    </div>
                    <div>
                      <span className="text-sm font-bold uppercase tracking-widest text-cyan-300">
                        Final Care Summary
                      </span>
                      <h4 className="text-3xl font-black font-heading text-white">
                        Tóm tắt Cuối phiên
                      </h4>
                    </div>
                  </div>
                  <CheckCircle2 size={32} className="text-emerald-400" />
                </div>

                <div className="space-y-4">
                  <div className="bg-white/10 border border-white/15 rounded-2xl p-4">
                    <div className="text-sm font-bold uppercase tracking-wider text-cyan-300">
                      Nhận định lâm sàng
                    </div>
                    <p className="text-xl text-slate-100 mt-1 font-medium">
                      Ghi nhận dấu hiệu nghi ngờ rung nhĩ trên chuỗi PPG 75s.
                    </p>
                  </div>
                  <div className="bg-white/10 border border-white/15 rounded-2xl p-4">
                    <div className="text-sm font-bold uppercase tracking-wider text-emerald-300">
                      Khuyến nghị theo dõi
                    </div>
                    <p className="text-xl text-slate-100 mt-1 font-medium">
                      Khám chuyên khoa Tim mạch & đo ECG kiểm chứng, duy trì chế
                      độ ít Natri.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-5 border-t border-white/15 text-lg">
                <span className="text-slate-300 font-medium">
                  Lưu vĩnh viễn tại Care History
                </span>
                <span className="px-3.5 py-1 rounded-full bg-emerald-500/25 text-emerald-300 font-bold">
                  Đã xác nhận
                </span>
              </div>
            </div>
          </div>
        </Interactive.Div>
      </div>
    </AbsoluteFill>
  );
};
