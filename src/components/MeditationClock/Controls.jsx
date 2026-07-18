import { Play, Pause, RotateCcw } from "lucide-react";

export default function Controls({
  isRunning,
  start,
  pause,
  reset,
}) {
  return (
    <div className="flex items-center justify-center gap-5">

      {/* Start / Pause */}
      {!isRunning ? (
        <button
          onClick={start}
          className="flex items-center gap-2 rounded-full bg-gray-900 px-6 py-3 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-black active:scale-95"
        >
          <Play size={18} fill="white" />
          <span className="font-medium">Start</span>
        </button>
      ) : (
        <button
          onClick={pause}
          className="flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-orange-600 active:scale-95"
        >
          <Pause size={18} fill="white" />
          <span className="font-medium">Pause</span>
        </button>
      )}

      {/* Reset */}
      <button
        onClick={reset}
        className="flex items-center gap-2 rounded-full border border-gray-300 bg-white px-6 py-3 text-gray-700 shadow transition-all duration-300 hover:scale-105 hover:border-gray-500 hover:bg-gray-100 active:scale-95"
      >
        <RotateCcw size={18} />
        <span className="font-medium">Reset</span>
      </button>

    </div>
  );
}