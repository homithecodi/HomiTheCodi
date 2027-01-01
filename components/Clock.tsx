"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Clock3, Monitor } from "lucide-react";

type ClockMode = "analog" | "digital";

type ClockProps = {
  showSeconds?: boolean;
  showSwitch?: boolean;
  digitalShowDate?: boolean;
  initialMode?: ClockMode;
  digitalFontSize?: number;
};

export default function Clock({
  showSeconds = true,
  showSwitch = true,
  digitalShowDate = true,
  initialMode = "digital",
  digitalFontSize = 48,
}: ClockProps) {
  const t = useTranslations("Clock");

  const [time, setTime] = useState<Date | null>(null);
  const [mode, setMode] = useState<ClockMode>(initialMode);

  useEffect(() => {
    const updateTime = () => setTime(new Date());

    updateTime();

    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  if (!time) return null;

  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();

  const hourAngle = ((hours % 12) + minutes / 60) * 30;
  const minuteAngle = (minutes + seconds / 60) * 6;
  const secondAngle = seconds * 6;

  const format = (value: number) => String(value).padStart(2, "0");

  const date = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(time);

  return (
    <div className="flex flex-col items-center gap-5">
      {/* Digital clock */}
      {mode === "digital" ? (
        <div dir="ltr" className="text-center">
          <div
            className="flex justify-center items-center font-mono font-semibold text-gray-900 dark:text-white tracking-wider"
            style={{ fontSize: `${digitalFontSize}px` }}
          >
            <span>{format(hours)}</span>

            <span className="text-(--accent)">:</span>

            <span>{format(minutes)}</span>

            {showSeconds && (
              <>
                <span className="text-(--accent)">:</span>
                <span>{format(seconds)}</span>
              </>
            )}
          </div>

          {/* Digital Date */}
          {digitalShowDate && (
            <p className="mt-2 text-gray-500 dark:text-gray-400 text-sm">
              {date}
            </p>
          )}
        </div>
      ) : (
        /* Analog clock */
        <div className="relative flex justify-center items-center bg-white dark:bg-white/[0.04] shadow-black/5 shadow-lg border border-gray-200 dark:border-white/10 rounded-full w-48 h-48">
          {[...Array(12)].map((_, i) => {
            const angle = i * 30;

            return (
              <span
                key={i}
                className="absolute font-medium text-gray-700 dark:text-gray-300 text-sm"
                style={{
                  transform: `rotate(${angle}deg) translateY(-76px) rotate(-${angle}deg)`,
                }}
              >
                {i === 0 ? 12 : i}
              </span>
            );
          })}

          <div
            className="absolute bg-gray-900 dark:bg-white rounded-full w-1.5 h-12 origin-bottom"
            style={{
              transform: `translateY(-50%) rotate(${hourAngle}deg)`,
            }}
          />

          <div
            className="absolute bg-gray-700 dark:bg-gray-300 rounded-full w-1 h-16 origin-bottom"
            style={{
              transform: `translateY(-50%) rotate(${minuteAngle}deg)`,
            }}
          />

          {showSeconds && (
            <div
              className="absolute bg-(--accent) rounded-full w-0.5 h-[72px] origin-bottom"
              style={{
                transform: `translateY(-50%) rotate(${secondAngle}deg)`,
              }}
            />
          )}

          <div className="z-10 absolute bg-(--accent) rounded-full w-3 h-3" />
        </div>
      )}
      {/* Mode switch */}
      {showSwitch && (
        <button
          type="button"
          onClick={() =>
            setMode((current) => (current === "digital" ? "analog" : "digital"))
          }
          className="flex items-center gap-2 px-4 py-2 border border-gray-200 hover:border-(--accent) dark:border-white/10 rounded-xl font-medium text-gray-600 hover:text-(--accent) dark:text-gray-300 text-sm transition-all cursor-pointer"
        >
          {mode === "digital" ? (
            <>
              <Clock3 size={16} />
              {t("analog")}
            </>
          ) : (
            <>
              <Monitor size={16} />
              {t("digital")}
            </>
          )}
        </button>
      )}
    </div>
  );
}
