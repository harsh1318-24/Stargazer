export default function TimerDisplay({ timeLeft }) {
  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const seconds = String(timeLeft % 60).padStart(2, "0");

  return (
    <div className="flex flex-col items-center select-none">
      {/* Timer */}
      <h1 className="text-7xl md:text-8xl font-extralight tracking-tight text-gray-800">
        {minutes}:{seconds}
      </h1>

      {/* Subtitle */}
      <p className="mt-3 uppercase tracking-[0.4em] text-xs text-gray-400">
        Meditation Session
      </p>
    </div>
  );
}