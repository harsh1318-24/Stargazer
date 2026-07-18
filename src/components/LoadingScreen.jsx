import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  const waterRef = useRef(null);
  const wavePathRef = useRef(null);
  const containerRef = useRef(null);

  const animFrameRef = useRef(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    let value = 0;

    const updateProgress = (val) => {
      setProgress(val);

      gsap.to(waterRef.current, {
        height: `${val}%`,
        duration: 0.4,
        ease: "power2.out",
      });
    };

    intervalRef.current = setInterval(() => {
      value++;

      updateProgress(value);

      if (value >= 100) {
        clearInterval(intervalRef.current);

        setTimeout(() => {
          gsap.to(containerRef.current, {
            opacity: 0,
            duration: 1,
            ease: "power2.inOut",
            onComplete: () => onComplete?.(),
          });
        }, 400);
      }
    }, 20);

    // Animated wave
    let t = 0;

    const animateWave = () => {
      t += 0.03;

      if (wavePathRef.current) {
        const w = window.innerWidth;

       const d = `
M 0 10
C ${w * 0.25} ${10 + Math.sin(t) * 8},
  ${w * 0.75} ${10 + Math.sin(t + 1) * 8},
  ${w} 10
L ${w} 20
L 0 20
Z
`;

        wavePathRef.current.setAttribute("d", d);
      }

      animFrameRef.current = requestAnimationFrame(animateWave);
    };

    animateWave();

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      clearInterval(intervalRef.current);
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Water */}
      <div
        ref={waterRef}
        className="absolute bottom-0 left-0 w-full"
        style={{ height: "0%" }}
      >
        <svg
          className="absolute w-full"
          style={{ top: -18 }}
          height="20"
          preserveAspectRatio="none"
        >
          <path
            ref={wavePathRef}
            fill="rgba(14,116,180,0.85)"
          />
        </svg>

        <div
          className="h-full w-full"
          style={{
            background: "rgba(14,116,180,0.85)",
          }}
        />
      </div>

      {/* Percentage */}
      <div className="relative z-10 flex flex-col items-center gap-3 select-none">
        <span
          style={{
            fontSize: "clamp(4rem,10vw,7rem)",
            fontWeight: 300,
            letterSpacing: "-0.04em",
            color: progress >= 50 ? "#08121f" : "#e0f2fe",
            transition: "0.3s",
            mixBlendMode: "difference",
          }}
        >
          {progress}%
        </span>

        <span
          className="text-xs uppercase tracking-[0.35em]"
          style={{
            color: progress >= 55 ? "#08121f" : "#7dd3fc",
            transition: "0.3s",
            mixBlendMode: "difference",
          }}
        >
          Loading
        </span>
      </div>
    </div>
  );
};
export default LoadingScreen;