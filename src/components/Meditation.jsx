import { useEffect, useRef, useState } from "react";

const durations = [1, 3, 5, 10];

const sounds = {
  None: "",
  Rain: "/audio/rain.mp3",
  Forest: "/audio/forest.mp3",
  Lofi: "/audio/lofi.mp3",
};

export default function Meditation() {
  const [minutes, setMinutes] = useState(5);
  const [timeLeft, setTimeLeft] = useState(300);

  const [running, setRunning] = useState(false);

  const [phase, setPhase] = useState("BREATHE IN");

  const [scale, setScale] = useState(1);

  const [sound, setSound] = useState("None");

  const audioRef = useRef(null);

  const inhaleRef = useRef(null);
  const exhaleRef = useRef(null);

  useEffect(() => {
    setTimeLeft(minutes * 60);
  }, [minutes]);

  useEffect(() => {
    if (!running) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [running]);

  useEffect(() => {
    if (!running) return;

    const cycle = () => {
      setPhase("BREATHE IN");
      setScale(1.4);
      inhaleRef.current?.play().catch(() => {});

      setTimeout(() => {
        setPhase("HOLD");

        setTimeout(() => {
          setPhase("BREATHE OUT");
          setScale(1);

          exhaleRef.current?.play().catch(() => {});
        }, 2000);
      }, 4000);
    };

    cycle();

    const interval = setInterval(cycle, 12000);

    return () => clearInterval(interval);
  }, [running]);

  useEffect(() => {
    if (!audioRef.current) return;

    if (sound === "None") {
      audioRef.current.pause();
      return;
    }

    audioRef.current.src = sounds[sound];
    audioRef.current.loop = true;
    audioRef.current.play().catch(() => {});
  }, [sound]);

  const progress =
    ((minutes * 60 - timeLeft) / (minutes * 60)) * 100;

  return (
    <div className="min-h-screen bg-[#F6F2EB] flex items-center justify-center p-10">

      <div className="w-full max-w-xl rounded-3xl bg-white shadow-2xl p-10">

        <h1 className="text-center text-4xl font-serif text-[#4B0F1F]">
          Meditation
        </h1>

        <p className="mt-2 text-center text-gray-500">
          Relax. Breathe. Be Present.
        </p>

        {/* Timer */}

        <div className="mt-8 flex justify-center gap-3">

          {durations.map((m) => (
            <button
              key={m}
              onClick={() => setMinutes(m)}
              className={`rounded-full px-5 py-2 transition

              ${
                minutes === m
                  ? "bg-[#4B0F1F] text-white"
                  : "bg-gray-200"
              }`}
            >
              {m} min
            </button>
          ))}

        </div>

        {/* Circle */}

        <div className="mt-12 flex justify-center">

          <div
            style={{
              transform: `scale(${scale})`,
              transition: "transform 4s ease-in-out",
            }}
            className="flex h-52 w-52 items-center justify-center rounded-full bg-gradient-to-br from-green-300 to-green-500 shadow-[0_0_80px_rgba(34,197,94,0.5)]"
          >
            <div className="text-center">

              <h2 className="text-xl font-bold text-white">

                {phase}

              </h2>

              <p className="mt-2 text-3xl text-white">

                {String(Math.floor(timeLeft / 60)).padStart(2, "0")}:
                {String(timeLeft % 60).padStart(2, "0")}

              </p>

            </div>
          </div>

        </div>

        {/* Progress */}

        <div className="mt-12">

          <div className="h-3 rounded-full bg-gray-200">

            <div
              className="h-3 rounded-full bg-green-500"
              style={{ width: `${progress}%` }}
            />

          </div>

        </div>

        {/* Sound */}

        <div className="mt-8">

          <label className="font-semibold">

            Ambient Sound

          </label>

          <select
            value={sound}
            onChange={(e) => setSound(e.target.value)}
            className="mt-2 w-full rounded-lg border p-3"
          >
            {Object.keys(sounds).map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>

        </div>

        {/* Controls */}

        <div className="mt-10 flex justify-center gap-4">

          <button
            onClick={() => setRunning(true)}
            className="rounded-xl bg-green-600 px-6 py-3 text-white"
          >
            Start
          </button>

          <button
            onClick={() => setRunning(false)}
            className="rounded-xl bg-yellow-500 px-6 py-3 text-white"
          >
            Pause
          </button>

          <button
            onClick={() => {
              setRunning(false);
              setTimeLeft(minutes * 60);
            }}
            className="rounded-xl bg-red-500 px-6 py-3 text-white"
          >
            Reset
          </button>

        </div>

      </div>

      {/* Audio */}

      <audio ref={audioRef} />

      {/* Optional voice cues */}

      <audio ref={inhaleRef} src="/audio/inhale.mp3" />

      <audio ref={exhaleRef} src="/audio/exhale.mp3" />

    </div>
  );
}