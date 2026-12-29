"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      }
      aria-label="Back to top"
      title="Back to top"
      className="
        fixed bottom-6 right-6 z-50 border-2 border-white
        w-12 h-12 rounded-xl
        flex items-center justify-center
        bg-(--accent) text-white
        shadow-lg shadow-black/10
        hover:-translate-y-1 hover:opacity-90
        transition-all duration-200 cursor-pointer
      "
    >
      <ArrowUp size={28} strokeWidth={4} />
    </button>
  );
}
