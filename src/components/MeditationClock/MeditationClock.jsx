import { useState } from "react";
import ClockFace from "./ClockFace";
import TimerDisplay from "./TimerDisplay";
import Controls from "./Controls";
import BreathingGuide from "./BreathingGuide";
import Quote from "./Quote";
import useMeditationTimer from "./useMeditationTimer";

export default function MeditationClock() {
  const SESSION_TIME = 15 * 60;

  const {
    timeLeft,
    isRunning,
    progress,
    breathing,
    start,
    pause,
    reset,
  } = useMeditationTimer(SESSION_TIME);

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-50 px-6">
      <div className="w-full max-w-5xl flex flex-col items-center">

        {/* Heading */}
        <p className="uppercase tracking-[0.5em] text-xs text-gray-400 mb-6">
          Mindful Moment
        </p>

        {/* Timer */}
        <TimerDisplay timeLeft={timeLeft} />

        {/* Clock */}
        <div className="my-10">
          <ClockFace progress={progress} />
        </div>

        {/* Breathing */}
        <BreathingGuide phase={breathing} />

        {/* Quote */}
        <Quote />

        {/* Buttons */}
        <div className="mt-10">
          <Controls
            isRunning={isRunning}
            start={start}
            pause={pause}
            reset={reset}
          />
        </div>

      </div>
    </div>
  );
}