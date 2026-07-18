import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  useGSAP(() => {
    gsap.fromTo(
      "#video-frame",
      {
        borderRadius: "0px",
        scale: 1,
      },
      {
        borderRadius: "9999px",
        scale: 0.82,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "+=800",
          scrub: true,
        },
      }
    );
  });

  return (
    <section
      id="hero"
      className="relative h-[200vh] w-screen bg-white"
    >
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <div
          id="video-frame"
          className="relative h-screen w-screen overflow-hidden"
        >
          {/* Hero Video */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/30" />

          {/* Bottom Content */}
          <div className="absolute bottom-12 left-12 right-12 z-20 flex items-end justify-between">
            {/* Left Side */}
            <div>
              <h1 className="stargazer-font text-[300px] leading-none text-white">
                Stargazer
              </h1>

              <p className="mt-5 max-w-md text-lg leading-relaxed text-gray-200">
                Discover tranquility through mindful meditation,
                calming sounds, and moments of peaceful reflection.
              </p>
            </div>

            {/* Right Side Text */}
            <div className="mb-32 max-w-[240px] mr-[300px]">
              <p className="text-xl font-light leading-9 tracking-wide text-white/90">
                Find stillness,
                <br />
                one breath
                <br />
                at a time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;