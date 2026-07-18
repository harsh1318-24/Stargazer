import { useEffect, useRef, useState } from "react";

export default function useMeditationTimer(initialTime) {
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [breathing, setBreathing] = useState("Inhale");

  // Click sound
  const clickSound = useRef(new Audio("/sounds/click.mp3"));

  // --------------------------
  // Timer
  // --------------------------
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsRunning(false);
          return 0;
        }

        // Play click
        clickSound.current.currentTime = 0;
        clickSound.current.volume = 0.2;
        clickSound.current.play().catch(() => {});

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  // --------------------------
  // Progress (0 → 1)
  // --------------------------
  useEffect(() => {
    setProgress((initialTime - timeLeft) / initialTime);
  }, [timeLeft, initialTime]);

  // --------------------------
  // Breathing Cycle
  // Inhale → Hold → Exhale
  // --------------------------
  useEffect(() => {
    if (!isRunning) return;

    const phases = [
      { name: "Inhale", duration: 4000 },
      { name: "Hold", duration: 2000 },
      { name: "Exhale", duration: 4000 },
    ];

    let current = 0;

    setBreathing(phases[current].name);

    const interval = setInterval(() => {
      current = (current + 1) % phases.length;
      setBreathing(phases[current].name);
    }, 4000);

    return () => clearInterval(interval);
  }, [isRunning]);

  // --------------------------
  // Controls
  // --------------------------
  const start = () => {
    setIsRunning(true);
  };

  const pause = () => {
    setIsRunning(false);
  };

  const reset = () => {
    setIsRunning(false);
    setTimeLeft(initialTime);
    setProgress(0);
    setBreathing("Inhale");
  };

  return {
    timeLeft,
    isRunning,
    progress,
    breathing,
    start,
    pause,
    reset,
  };
}