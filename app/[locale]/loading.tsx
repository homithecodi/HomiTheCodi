import { LoaderCircle } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex flex-col justify-center items-center gap-5 min-h-[60vh]">
      <LoaderCircle
        size={36}
        strokeWidth={1.5}
        className="text-(--accent) animate-spin"
      />

      <p className="font-medium text-gray-500 dark:text-gray-400 text-sm tracking-wide">
        Loading...
      </p>
    </div>
  );
}
