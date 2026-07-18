import { motion } from "framer-motion";
import ClockHand from "./ClockHand";
export default function ClockFace({ progress }) {
  // progress = 0 → 1
  const rotation = progress * 360;

  return (
    <div className="relative flex items-center justify-center">

      {/* Glow */}
      <div className="absolute h-[430px] w-[430px] rounded-full bg-white blur-3xl opacity-80" />

      {/* Clock */}
      <div className="relative h-[420px] w-[420px] rounded-full border border-gray-200 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.08)] flex items-center justify-center">

        {/* Tick Marks */}
        {Array.from({ length: 60 }).map((_, i) => (
          <div
            key={i}
            className="absolute h-full w-full"
            style={{
              transform: `rotate(${i * 6}deg)`,
            }}
          >
            <div
              className={`mx-auto mt-2 rounded-full ${
                i % 5 === 0
                  ? "h-4 w-[2px] bg-gray-400"
                  : "h-2 w-[1px] bg-gray-300"
              }`}
            />
          </div>
        ))}

        {/* Numbers */}
        {[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((num, index) => {
          const angle = ((index * 30) - 90) * (Math.PI / 180);
          const radius = 165;

          return (
            <span
              key={num}
              className="absolute text-gray-500 text-sm font-light"
              style={{
                left: `${210 + radius * Math.cos(angle)}px`,
                top: `${210 + radius * Math.sin(angle)}px`,
                transform: "translate(-50%, -50%)",
              }}
            >
              {num}
            </span>
          );
        })}

        {/* Progress Hand */}
        
      </div>
    </div>
  );
}