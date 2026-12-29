"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Palette } from "lucide-react";

const palettes = [
  { name: "Blue", value: "blue", color: "#3979e8" },
  { name: "Purple", value: "purple", color: "#9061db" },
  { name: "Orange", value: "orange", color: "#ed873c" },
  { name: "Green", value: "green", color: "#239b73" },
  { name: "Rose", value: "rose", color: "#dc6685" },
  { name: "Cyan", value: "cyan", color: "#16a9c5" },
] as const;

type Palette = (typeof palettes)[number]["value"];

const getPalette = () => {
  return localStorage.getItem("palette") || "orange";
};

const getServerPalette = () => "orange";

const subscribe = (callback: () => void) => {
  window.addEventListener("palette-change", callback);

  return () => {
    window.removeEventListener("palette-change", callback);
  };
};

export default function PaletteSwitcher() {
  const [isOpen, setIsOpen] = useState(false);

  const selectedPalette = useSyncExternalStore(
    subscribe,
    getPalette,
    getServerPalette,
  );

  useEffect(() => {
    document.documentElement.dataset.palette = selectedPalette;
  }, [selectedPalette]);

  function changePalette(palette: Palette) {
    localStorage.setItem("palette", palette);
    window.dispatchEvent(new Event("palette-change"));
  }

  return (
    <div className="relative">
      {/* Toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Choose theme color"
        aria-expanded={isOpen}
        className="flex justify-center items-center hover:bg-gray-200 dark:bg-gray-800 rounded-lg w-10 h-10 text-gray-800 dark:text-white transition cursor-pointer"
        style={{ backgroundColor: "var(--accent)" }}
      >
        <Palette size={20} />
      </button>

      {/* Color options */}
      {isOpen && (
        <div className="top-12 right-0 z-50 absolute flex items-center gap-2 bg-white dark:bg-gray-900 shadow-lg p-3 border border-gray-200 dark:border-gray-700 rounded-xl">
          {palettes.map((palette) => (
            <button
              key={palette.value}
              onClick={() => changePalette(palette.value)}
              title={palette.name}
              aria-label={`Select ${palette.name} palette`}
              aria-pressed={selectedPalette === palette.value}
              className={`h-7 w-7 rounded-full border-2 transition cursor-pointer
                hover:scale-110 ${
                  selectedPalette === palette.value
                    ? "border-gray-900 dark:border-white scale-110"
                    : "border-transparent"
                }`}
              style={{ backgroundColor: palette.color }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
