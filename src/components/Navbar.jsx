import { useEffect, useRef, useState } from "react";
import { HiMusicalNote } from "react-icons/hi2";

const navItems = ["Home", "About", "Journal", ];

export default function Navbar() {
  const [lastScrollY, setLastScrollY] = useState(0);
  const [showNav, setShowNav] = useState(true);
  const [showMusicMenu, setShowMusicMenu] = useState(false);

  const audioRef = useRef(null);
  const menuRef = useRef(null);

 const sounds = {
  rain: "/audio/rain.mpeg",
  ocean: "/audio/ocean.mpeg",
  lofi: "/audio/lofi.mpeg",
};

  const playSound = (sound) => {
    if (!audioRef.current) return;

    if (sound === "") {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current.removeAttribute("src");
      setShowMusicMenu(false);
      return;
    }

    audioRef.current.src = sounds[sound];
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;

    audioRef.current.play().catch(() => {});

    setShowMusicMenu(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;

      if (current > lastScrollY && current > 20) {
        setShowNav(false);
      } else {
        setShowNav(true);
      }

      setLastScrollY(current);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowMusicMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-transform duration-300 ${
        showNav ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="group flex w-full items-center justify-between bg-white px-10 py-4 shadow-lg transition-all duration-300 hover:bg-[#465747]">
        {/* Logo */}
        <a
          href="#home"
          className="stargazer-font text-4xl text-black transition-colors duration-300 group-hover:text-white"
        >
          Stargazer
        </a>

        {/* Navigation */}
        <nav className="hidden items-center gap-10 md:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative text-sm uppercase tracking-widest text-black transition-colors duration-300 group-hover:text-white"
            >
              {item}

              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-white transition-all duration-300 hover:w-full"></span>
            </a>
          ))}

          <div className="h-6 w-px bg-black transition-colors duration-300 group-hover:bg-white"></div>

          <a
            href="#contact"
            className="relative text-sm uppercase tracking-widest text-black transition-colors duration-300 group-hover:text-white"
          >
            Contact

            <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-white transition-all duration-300 hover:w-full"></span>
          </a>

          {/* Music */}
          <div className="relative ml-2" ref={menuRef}>
            <button
              onClick={() => setShowMusicMenu(!showMusicMenu)}
              className="text-2xl text-black transition-colors duration-300 group-hover:text-white"
            >
              <HiMusicalNote />
            </button>

            {showMusicMenu && (
              <div className="absolute right-0 mt-3 w-40 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-xl text-black">
                <button
                  onClick={() => playSound("")}
                  className="block w-full px-4 py-3 text-left text-sm transition hover:bg-gray-100"
                >
                  Off
                </button>

                <button
                  onClick={() => playSound("rain")}
                  className="block w-full px-4 py-3 text-left text-sm transition hover:bg-gray-100"
                >
                  Rainfall
                </button>

                <button
                  onClick={() => playSound("ocean")}
                  className="block w-full px-4 py-3 text-left text-sm transition hover:bg-gray-100"
                >
                  Ocean
                </button>

                <button
                  onClick={() => playSound("lofi")}
                  className="block w-full px-4 py-3 text-left text-sm transition hover:bg-gray-100"
                >
                  Lo-fi
                </button>
              </div>
            )}
          </div>
        </nav>
      </div>

      <audio ref={audioRef} />
    </header>
  );
}