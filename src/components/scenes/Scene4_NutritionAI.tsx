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
  Apple,
  Bot,
  BookOpenCheck,
  Sparkles,
  CheckCircle2,
  Salad,
} from "lucide-react";
import { AnimatedText } from "../ui/AnimatedText";

export const Scene4_NutritionAI: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, 15, 180, 195], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const leftCard = spring({ frame: frame - 12, fps, config: { damping: 14 } });
  const rightCard = spring({ frame: frame - 24, fps, config: { damping: 14 } });
  const replyProgress = spring({
    frame: frame - 68,
    fps,
    config: { damping: 14 },
  });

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
        <div className="inline-flex items-center space-x-3 bg-amber-500/10 border border-amber-500/30 px-6 py-2 rounded-full mb-4">
          <Sparkles size={24} className="text-amber-600" />
          <span className="text-xl font-bold text-amber-700 tracking-widest uppercase">
            Nutrition Guidance & AI Assistant
          </span>
        </div>
        <h1 className="text-7xl leading-tight font-black font-heading text-slate-900 tracking-tight">
          <AnimatedText text="Dinh dưỡng Tim mạch & Trợ lý AI" delay={5} />
        </h1>
        <p className="text-3xl text-slate-600 mt-3 font-medium">
          <AnimatedText
            text="Tra cứu 5.950+ thực phẩm chuẩn y khoa và hỏi đáp cá nhân hóa 24/7"
            delay={14}
          />
        </p>
      </Interactive.Div>

      {/* Two-Column Showcase */}
      <div className="grid grid-cols-12 gap-10 w-full max-w-[1520px] mt-40 relative z-10 h-[620px]">
        {/* Left: Nutrition Library Card */}
        <Interactive.Div
          name="Nutrition Card"
          style={{
            transform: `translateY(${interpolate(leftCard, [0, 1], [30, 0])}px) scale(${interpolate(leftCard, [0, 1], [0.94, 1])})`,
            opacity: leftCard,
          }}
          className="col-span-6 bg-white/92 backdrop-blur-2xl border border-slate-200 rounded-[2.75rem] p-10 shadow-[0_24px_60px_-20px_rgba(5,150,105,0.2)] flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600">
                  <Salad size={42} />
                </div>
                <div>
                  <h3 className="text-4xl font-black font-heading text-slate-900">
                    Dinh dưỡng Khoa học
                  </h3>
                  <p className="text-xl text-slate-500 font-medium">
                    Quy tắc dinh dưỡng cho người tim mạch
                  </p>
                </div>
              </div>
              <div className="bg-emerald-600 text-white px-5 py-2.5 rounded-2xl text-center">
                <div className="text-3xl font-black leading-none">5,957</div>
                <div className="text-sm font-semibold text-emerald-100 mt-1">
                  Thực phẩm
                </div>
              </div>
            </div>

            <div className="space-y-4 mt-6">
              {[
                {
                  name: "Cá hồi áp chảo & Rau xanh",
                  tag: "Giàu Omega-3 • Tốt cho nhịp tim",
                  kcal: "320 kcal",
                  badge: "Khuyên dùng",
                },
                {
                  name: "Yến mạch hạt chia ít đường",
                  tag: "Chất xơ hòa tan • Giảm cholesterol",
                  kcal: "260 kcal",
                  badge: "Khuyên dùng",
                },
                {
                  name: "Kiểm soát Natri < 2.000 mg/ngày",
                  tag: "Quy tắc lâm sàng có trích dẫn nguồn",
                  kcal: "AHA / ESC",
                  badge: "Bằng chứng",
                },
              ].map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between bg-slate-50 border border-slate-200/80 rounded-2xl px-6 py-4"
                >
                  <div className="flex items-center space-x-4">
                    <CheckCircle2
                      size={28}
                      className="text-emerald-600 shrink-0"
                    />
                    <div>
                      <div className="text-2xl font-bold text-slate-900">
                        {item.name}
                      </div>
                      <div className="text-lg text-slate-500 font-medium">
                        {item.tag}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-700 text-base font-bold">
                      {item.badge}
                    </span>
                    <div className="text-lg font-bold text-slate-600 mt-1">
                      {item.kcal}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-3 text-slate-600 text-xl font-semibold pt-4 border-t border-slate-100">
            <BookOpenCheck size={26} className="text-emerald-600" />
            <span>22.000+ khẩu phần chuẩn hóa & nguồn y khoa minh bạch</span>
          </div>
        </Interactive.Div>

        {/* Right: AI Health Assistant */}
        <Interactive.Div
          name="AI Assistant Card"
          style={{
            transform: `translateY(${interpolate(rightCard, [0, 1], [30, 0])}px) scale(${interpolate(rightCard, [0, 1], [0.94, 1])})`,
            opacity: rightCard,
          }}
          className="col-span-6 bg-slate-900 border border-slate-800 rounded-[2.75rem] p-10 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.45)] flex flex-col justify-between text-white"
        >
          <div className="flex items-center justify-between pb-5 border-b border-slate-800">
            <div className="flex items-center space-x-4">
              <div className="p-4 rounded-2xl bg-cyan-500/20 border border-cyan-400/30 text-cyan-300">
                <Bot size={40} />
              </div>
              <div>
                <h3 className="text-4xl font-black font-heading text-white">
                  Trợ lý AI HealthSense
                </h3>
                <p className="text-xl text-slate-400 font-medium">
                  Hiểu lịch sử đo PPG & chế độ dinh dưỡng của bạn
                </p>
              </div>
            </div>
            <span className="px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-lg font-bold">
              Trực tuyến 24/7
            </span>
          </div>

          {/* Chat Bubbles */}
          <div className="flex-1 flex flex-col justify-center space-y-6 my-4">
            {/* User message */}
            <div className="self-end max-w-[85%] bg-blue-600 text-white rounded-3xl rounded-br-md px-7 py-5 shadow-lg">
              <p className="text-2xl font-medium leading-snug">
                Sau buổi chạy bộ 5km có nhịp tim hơi cao, tối nay mình nên ăn gì
                để tốt cho tim mạch?
              </p>
            </div>

            {/* AI reply */}
            <div
              style={{
                opacity: replyProgress,
                transform: `translateY(${interpolate(replyProgress, [0, 1], [20, 0])}px)`,
              }}
              className="self-start max-w-[92%] bg-slate-800 border border-slate-700 text-slate-100 rounded-3xl rounded-bl-md px-7 py-5 shadow-lg"
            >
              <div className="flex items-center space-x-2 text-cyan-300 text-lg font-bold mb-2">
                <Apple size={22} />
                <span>Gợi ý cá nhân hóa từ HealthSense AI</span>
              </div>
              <p className="text-2xl leading-snug text-slate-100">
                Ưu tiên <strong className="text-cyan-300">cá hồi giàu Omega-3</strong>,
                rau lá xanh bổ sung Kali & Magie, hạn chế caffeine và muối. Nếu
                thấy hồi hộp kéo dài, hãy đo lại PPG 75 giây và gửi Bác sĩ ngay!
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between text-slate-400 text-lg font-medium pt-4 border-t border-slate-800">
            <span>Đồng bộ ngữ cảnh cuộc trò chuyện</span>
            <span className="text-cyan-400 font-bold">Spring AI • RAG Dinh dưỡng</span>
          </div>
        </Interactive.Div>
      </div>
    </AbsoluteFill>
  );
};
