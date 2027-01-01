import type { LucideIcon } from "lucide-react";

type InterestProps = {
  icon: LucideIcon;
  title: string;
  color?: string;
  iconSize?: number;
  iconWidth?: number;
};

export default function Interest({
  icon: Icon,
  title,
  color = "var(--accent)",
  iconSize = 48,
  iconWidth = 1.8,
}: InterestProps) {
  return (
    <div className="p-6 border-2 border-(--foreground)/10 hover:border-(--accent)/50 rounded-2xl transition-all hover:-translate-y-1 duration-300">
      <Icon size={iconSize} color={color} strokeWidth={iconWidth} />

      <h3 className="mt-5 font-semibold">{title}</h3>
    </div>
  );
}
