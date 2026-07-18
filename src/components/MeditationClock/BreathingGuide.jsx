import { motion } from "framer-motion";

export default function BreathingGuide({ phase }) {
  const getAnimation = () => {
    switch (phase) {
      case "Inhale":
        return {
          scale: 1.25,
          transition: {
            duration: 4,
            ease: "easeInOut",
          },
        };

      case "Hold":
        return {
          scale: 1.25,
          transition: {
            duration: 2,
          },
        };

      case "Exhale":
        return {
          scale: 1,
          transition: {
            duration: 4,
            ease: "easeInOut",
          },
        };

      default:
        return {
          scale: 1,
        };
    }
  };

  return (
    <div className="mt-6 flex flex-col items-center">

      {/* Breathing Circle */}
      <motion.div
        animate={getAnimation()}
        className="mb-6 h-24 w-24 rounded-full border-2 border-orange-300 bg-orange-100/30 shadow-lg"
      />

      {/* Phase */}
      <h2 className="text-2xl font-light tracking-[0.25em] uppercase text-gray-700">
        {phase}
      </h2>

      <p className="mt-2 text-sm text-gray-400">
        Follow your breath slowly
      </p>

    </div>
  );
}