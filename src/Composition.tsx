import { AbsoluteFill, Sequence } from "remotion";
import { Scene1_IoTConnection } from "./components/scenes/Scene1_IoTConnection";
import { Scene2_Workout } from "./components/scenes/Scene2_Workout";
import { Scene3_AIAFib } from "./components/scenes/Scene3_AIAFib";
import { Scene4_Sleep } from "./components/scenes/Scene4_Sleep";
import { Scene5_Telemedicine } from "./components/scenes/Scene5_Telemedicine";
import { Scene6_Outro } from "./components/scenes/Scene6_Outro";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

const { fontFamily: montserratFontFamily } = loadMontserrat("normal", {
  weights: ["400", "500", "700", "900"],
  subsets: ["latin", "latin-ext", "vietnamese"],
});

const { fontFamily: interFontFamily } = loadInter("normal", {
  weights: ["300", "400", "500", "600", "700"],
  subsets: ["latin", "latin-ext", "vietnamese"],
});

export const HealthSensePromo = () => {
  return (
    <AbsoluteFill
      style={{ fontFamily: interFontFamily }}
      className="bg-[oklch(86.5%_0.012_325.68)]"
    >
      <style>{`
        h1, h2, h3, h4, h5, h6, .font-heading {
          font-family: ${montserratFontFamily} !important;
        }
      `}</style>
      {/* Background (Deep Primary Theme) */}
      <AbsoluteFill className="bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-50/50 via-slate-50 to-slate-50" />
      {/* 
        Scene Timing Overview (30fps):
        0 - 150 (0-5s)    : IoT Connection
        135 - 345 (4.5-11.5s): Workout Mode
        330 - 570 (11-19s) : AI & AFib Warning
        555 - 735 (18.5-24.5s): Sleep
        720 - 960 (24-32s): Telemedicine
        945 - 1125 (31.5-37.5s): Outro
      */}
      <Sequence durationInFrames={150}>
        <Scene1_IoTConnection />
      </Sequence>
      <Sequence from={135} durationInFrames={210}>
        <Scene2_Workout />
      </Sequence>
      <Sequence from={330} durationInFrames={240}>
        <Scene3_AIAFib />
      </Sequence>
      <Sequence from={555} durationInFrames={180}>
        <Scene4_Sleep />
      </Sequence>
      <Sequence from={720} durationInFrames={240}>
        <Scene5_Telemedicine />
      </Sequence>
      <Sequence from={945} durationInFrames={180}>
        <Scene6_Outro />
      </Sequence>
    </AbsoluteFill>
  );
};
