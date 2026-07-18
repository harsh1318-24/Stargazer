import { motion } from "framer-motion";

export default function ClockHand({ progress }) {
  // progress = 0 -> 1
  const rotation = progress * 360;

  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center"
      animate={{ rotate: rotation }}
      transition={{
        ease: "linear",
        duration: 0.5,
      }}
    >
      {/* Clock Hand */}
      <div
        className="absolute bottom-1/2 h-40 w-1 rounded-full bg-orange-500 origin-bottom shadow-lg"
        style={{
          transformOrigin: "bottom center",
        }}
      />

      {/* Center Pin */}
      <div className="absolute h-5 w-5 rounded-full bg-orange-500 border-4 border-white shadow-lg z-20" />
    </motion.div>
  );
}