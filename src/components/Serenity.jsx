import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const images = [
  {
    src: "/images/p1.webp",
    className: "left-20 top-24 rotate-[-8deg] float1",
  },
  {
    src: "/images/p2.jpeg",
    className: "right-28 top-44 rotate-[6deg] float2",
  },
  {
    src: "/images/p3.jpeg",
    className: "left-40 bottom-20 rotate-[10deg] float3",
  },
  {
    src: "/images/p6.jpeg",
    className: "right-48 bottom-24 rotate-[-12deg] float4",
  },
  {
    src: "/images/forest.jpg",
    className: "left-[42%] top-10 rotate-[3deg] float5",
  },
];

export default function Serenity() {
  const sectionRef = useRef(null);

  useGSAP(() => {
  // Text animation
  gsap.from(".fade-text", {
    opacity: 0,
    y: 80,
    duration: 1.2,
    stagger: 0.2,
    ease: "power4.out",
    scrollTrigger: {
      trigger: "#about",
      start: "top 75%",
    },
  });

  // Cards entrance
  gsap.from(".floating-card", {
    opacity: 0,
    y: 180,
    scale: 0.7,
    rotate: () => gsap.utils.random(-20, 20),
    duration: 1.5,
    stagger: 0.12,
    ease: "power4.out",
    scrollTrigger: {
      trigger: "#about",
      start: "top 80%",
    },
  });

  // Floating animation (different timings)
  gsap.utils.toArray(".floating-card").forEach((card, i) => {
    gsap.to(card, {
      y: gsap.utils.random(-30, 30),
      x: gsap.utils.random(-15, 15),
      rotation: gsap.utils.random(-5, 5),
      duration: gsap.utils.random(3, 6),
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    // Scroll parallax
    gsap.to(card, {
      y: (i + 1) * 50,
      scrollTrigger: {
        trigger: "#about",
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    });
  });
});

 const handleMouseMove = (e) => {
  const rect = sectionRef.current.getBoundingClientRect();

  const mouseX = e.clientX - rect.left;
  const mouseY = e.clientY - rect.top;

  gsap.utils.toArray(".floating-card").forEach((card) => {
    const speed = Number(card.dataset.speed);

    const moveX = (mouseX - rect.width / 2) * speed;
    const moveY = (mouseY - rect.height / 2) * speed;

    gsap.to(card, {
      x: moveX,
      y: moveY,
      rotation: moveX * 0.02,
      duration: 1,
      ease: "power3.out",
    });
  });
};
  return (
    <section
      id="about"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#5C705C]"
    >
      {images.map((img, i) => (
        <div
          key={i}
          data-speed={(i + 1) * 0.015}
          className={`floating-card absolute ${img.className}
          rounded-2xl bg-white/10 p-3 shadow-2xl
          backdrop-blur-md transition-all duration-500
          hover:scale-110 hover:rotate-0 cursor-pointer`}
        >
          <img
            src={img.src}
            className="h-64 w-48 rounded-xl object-cover select-none"
            draggable="false"
            alt=""
          />
        </div>
      ))}

      <div className="z-20 max-w-5xl text-center px-8">
        <p className="fade-text mb-6 uppercase tracking-[0.45em] text-white/70">
          BREATHE • MEDITATE • GROW
        </p>

        <h2 className="fade-text text-6xl font-light leading-tight text-white md:text-7xl xl:text-8xl">
          Discover peace
          <br />
          within yourself.
        </h2>

        <p className="fade-text mx-auto mt-10 max-w-2xl text-lg leading-9 text-white/80">
          Immerse yourself in calming sounds, mindful meditation,
          breathing exercises, and moments of quiet reflection designed
          to restore balance and clarity.
        </p>

        <button
          className="
          fade-text
          mt-14
          rounded-full
          border
          border-white
          px-10
          py-4
          text-white
          transition-all
          duration-300
          hover:bg-white
          hover:text-[#5C705C]
        "
        >
          Begin Your Journey
        </button>
      </div>
    </section>
  );
}