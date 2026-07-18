import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  HiOutlineUserGroup,
  HiOutlineShieldCheck,
  HiOutlineHeart,
} from "react-icons/hi2";

gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    icon: <HiOutlineUserGroup size={34} />,
    title: "Licensed Experts",
    text: "Connect with certified therapists who provide compassionate support tailored to your needs.",
  },
  {
    icon: <HiOutlineShieldCheck size={34} />,
    title: "Private & Confidential",
    text: "Your conversations remain secure, respectful, and completely confidential.",
  },
  {
    icon: <HiOutlineHeart size={34} />,
    title: "Personalized Care",
    text: "Receive guidance that fits your emotions, lifestyle, and personal journey.",
  },
];

export default function Support() {
  const section = useRef();

  useGSAP(() => {
    gsap.from(".support-text", {
      opacity: 0,
      x: -100,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: section.current,
        start: "top 70%",
      },
    });

    gsap.from(".support-image", {
      opacity: 0,
      x: 100,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: section.current,
        start: "top 70%",
      },
    });

    gsap.from(".support-card", {
      opacity: 0,
      y: 80,
      stagger: 0.15,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".support-cards",
        start: "top 80%",
      },
    });
  });

  return (
    <section
      id="support"
      ref={section}
      className="relative overflow-hidden bg-[#F7EFE4] py-32"
    >
      {/* Background Blur */}
      <div className="absolute -left-28 top-10 h-80 w-80 rounded-full bg-[#5C705C]/10 blur-3xl" />
      <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#8EA68E]/20 blur-3xl" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-20 px-8 lg:flex-row">
        {/* Left */}
        <div className="support-text flex-1">
          <p className="mb-4 uppercase tracking-[0.35em] text-[#5C705C]">
            You're Not Alone
          </p>

          <h2 className="mb-8 text-5xl font-light leading-tight text-[#2D2D2D] md:text-6xl">
            Support When
            <br />
            You Need It.
          </h2>

          <p className="max-w-xl text-lg leading-9 text-gray-600">
            Healing isn't always something we do by ourselves. If stress,
            anxiety, or overwhelming emotions become difficult to manage,
            speaking with a licensed mental health professional can provide
            guidance, clarity, and a safe place to grow.
          </p>

          <button className="mt-10 rounded-full bg-[#5C705C] px-8 py-4 text-white transition-all duration-300 hover:scale-105 hover:bg-[#465747]">
            Find a Therapist
          </button>
        </div>

        {/* Right */}
        <div className="support-image flex flex-1 justify-center">
          <img
            src="/images/p5.jpg"
            alt="Therapy"
            className="w-[430px] drop-shadow-2xl"
          />
        </div>
      </div>

      {/* Cards */}
      <div className="support-cards relative mx-auto mt-28 grid max-w-7xl grid-cols-1 gap-8 px-8 md:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.title}
            className="support-card rounded-3xl border border-white/40 bg-white/60 p-8 backdrop-blur-lg transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
          >
            <div className="mb-6 text-[#5C705C]">{card.icon}</div>

            <h3 className="mb-4 text-2xl text-[#2D2D2D]">{card.title}</h3>

            <p className="leading-8 text-gray-600">{card.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}