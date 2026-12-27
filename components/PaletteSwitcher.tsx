"use client";

import { useEffect, useSyncExternalStore } from "react";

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
  return localStorage.getItem("palette") || "blue";
};

const getServerPalette = () => "blue";

const subscribe = (callback: () => void) => {
  window.addEventListener("palette-change", callback);

  return () => {
    window.removeEventListener("palette-change", callback);
  };
};

export default function PaletteSwitcher() {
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
    <div className="flex items-center gap-3">
      {palettes.map((palette) => (
        <button
          key={palette.value}
          onClick={() => changePalette(palette.value)}
          title={palette.name}
          aria-label={`Select ${palette.name} palette`}
          aria-pressed={selectedPalette === palette.value}
          className={`h-8 w-8 rounded-full border-2 transition-transform hover:scale-110 ${
            selectedPalette === palette.value
              ? "border-gray-900 dark:border-white scale-110"
              : "border-transparent"
          }`}
          style={{ backgroundColor: palette.color }}
        />
      ))}
    </div>
  );
}
