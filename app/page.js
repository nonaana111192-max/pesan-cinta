"use client";
import { useState } from "react";
import StageOne from "./components/StageOne";
import StageTwo from "./components/StageTwo";
import StageThree from "./components/StageThree";
import StageFour from "./components/StageFour";

export default function Home() {
  const [stage, setStage] = useState(1);
  const next = () => setStage((s) => s + 1);
const name = "Titi Sayang";
  return (
    <main className="min-h-screen flex items-center justify-center bg-pink-50">
      {stage === 1 && <StageOne next={next} />}
      {stage === 2 && <StageTwo next={next} />}
      {stage === 3 && <StageThree next={next} />}
      {stage === 4 && <StageFour />}
    </main>
  );
}
