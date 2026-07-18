import { useEffect, useState } from "react";

const quotes = [
  "One breath at a time.",
  "Peace begins with a single breath.",
  "Be present in this moment.",
  "Silence is your superpower.",
  "Your mind is your home.",
  "Let go of what you cannot control.",
  "Slow down. Breathe. Smile.",
  "Stillness speaks.",
  "You are exactly where you need to be.",
  "Calm mind. Strong heart."
];

export default function Quote() {
  const [quote, setQuote] = useState("");

  useEffect(() => {
    const random =
      quotes[Math.floor(Math.random() * quotes.length)];
    setQuote(random);
  }, []);

  return (
    <div className="mt-10 max-w-md text-center">
      <p className="text-lg italic font-light text-gray-500">
        "{quote}"
      </p>
    </div>
  );
}