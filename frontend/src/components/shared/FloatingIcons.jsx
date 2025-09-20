import { useEffect, useState } from "react";

const FloatingIcons = () => {
  const [showArrow, setShowArrow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight =
        document.querySelector("section")?.clientHeight || 0;

      if (window.scrollY > heroHeight / 2) {
        setShowArrow(true);
      } else {
        setShowArrow(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 flex flex-col space-y-3 z-50">
      <div className="relative w-14 h-14 bg-[var(--duke-blue)] text-white flex items-center justify-center rounded-full shadow-lg">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-message-circle"
        >
          <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
        </svg>
        <div className="absolute top-3 right-2 flex size-3">
          <span className="absolute w-2 h-2 animate-ping rounded-full bg-green-400 opacity-75"></span>
          <span className="relative size-2 rounded-full bg-green-500"></span>
        </div>
      </div>

      <div className="w-14 h-14 flex items-center justify-center">
        <div
          className={`w-14 h-14 bg-[var(--duke-blue)] text-white flex items-center justify-center rounded-full shadow-lg transition-all duration-500 ease-in-out ${
            showArrow
              ? "opacity-100 scale-100"
              : "opacity-0 scale-0 pointer-events-none"
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-arrow-up"
          >
            <path d="m5 12 7-7 7 7" />
            <path d="M12 19V5" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default FloatingIcons;
