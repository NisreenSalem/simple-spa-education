import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  const handleScroll = () => {
    setIsVisible(window.scrollY > 400);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={`
        fixed bottom-6 right-6 z-50
        flex items-center justify-center
        w-14 h-14
        rounded-full
        bg-gradient-to-r from-blue-600 to-indigo-600
        text-white
        shadow-lg shadow-blue-500/30
        backdrop-blur-md
        transition-all duration-300
        hover:scale-110
        hover:-translate-y-1
        hover:shadow-xl hover:shadow-blue-500/50
        active:scale-95
        ${
          isVisible
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-10 pointer-events-none"
        }
      `}
    >
      {/* Pulse Ring */}
      <span className="absolute inset-0 rounded-full bg-blue-500 animate-ping opacity-20"></span>

      {/* Icon */}
      <ArrowUp size={24} className="relative z-10" />
    </button>
  );
};

export default ScrollToTop;