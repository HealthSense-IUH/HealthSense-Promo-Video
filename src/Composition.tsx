import { AbsoluteFill, Sequence } from "remotion";
import { Scene1_IoTConnection } from "./components/scenes/Scene1_IoTConnection";
import { Scene2_AIAFib } from "./components/scenes/Scene2_AIAFib";
import { Scene3_Workout } from "./components/scenes/Scene3_Workout";
import { Scene4_NutritionAI } from "./components/scenes/Scene4_NutritionAI";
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
      className="bg-slate-50"
    >
      <style>{`
        h1, h2, h3, h4, h5, h6, .font-heading {
          font-family: ${montserratFontFamily} !important;
        }
      `}</style>

      {/* Clean Clinical-Tech Light Background */}
      <AbsoluteFill className="bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.12),_transparent_45%),radial-gradient(circle_at_bottom_right,_rgba(37,99,235,0.10),_transparent_50%)]" />

      {/*
        Scene Timing Overview (30fps, total 1185 frames = 39.5s):
          0 -  150 (0.0s -  5.0s) : Scene 1 - IoT Wearable & BLE 5.0 Connection
        135 -  390 (4.5s - 13.0s) : Scene 2 - AI AFib V6 Detection & Alert
        375 -  600 (12.5s - 20.0s): Scene 3 - Running & Active Workout
        585 -  780 (19.5s - 26.0s): Scene 4 - Cardiovascular Nutrition & AI Assistant
        765 - 1005 (25.5s - 33.5s): Scene 5 - 1-on-1 Telemedicine & Final Care Summary
        990 - 1185 (33.0s - 39.5s): Scene 6 - Brand Outro & IUH Team
      */}
      <Sequence durationInFrames={150}>
        <Scene1_IoTConnection />
      </Sequence>
      <Sequence from={135} durationInFrames={255}>
        <Scene2_AIAFib />
      </Sequence>
      <Sequence from={375} durationInFrames={225}>
        <Scene3_Workout />
      </Sequence>
      <Sequence from={585} durationInFrames={195}>
        <Scene4_NutritionAI />
      </Sequence>
      <Sequence from={765} durationInFrames={240}>
        <Scene5_Telemedicine />
      </Sequence>
      <Sequence from={990} durationInFrames={195}>
        <Scene6_Outro />
      </Sequence>
    </AbsoluteFill>
  );
};
