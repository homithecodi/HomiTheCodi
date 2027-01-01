import { Code2, Gamepad2, Sparkles } from "lucide-react";

export default function AbstractVisual() {
  return (
    <div className="group relative flex justify-center items-center min-h-[360px] **:transition-all **:duration-300 **:ease-in-out">
      <div className="absolute bg-(--accent)/10 blur-3xl rounded-full w-72 md:w-96 h-72 md:h-96" />

      <div className="relative w-64 md:w-80 h-64 md:h-80 group-hover:scale-105 group-hover:-translate-y-2">
        <div className="absolute inset-0 bg-linear-to-br from-(--accent) to-(--accent)/10 shadow-2xl rounded-[35%] rotate-12 " />

        <div className="absolute inset-8 bg-white/10 backdrop-blur-md border border-white/40 rounded-[30%] -rotate-12" />

        <div className="absolute inset-0 flex justify-center items-center">
          <Code2 size={100} strokeWidth={2} className="text-white" />
        </div>

        <div
          className="-top-5 -right-5 absolute flex justify-center items-center bg-(--background)
                        shadow-xl border border-(--foreground)/10 rounded-2xl w-16 h-16 rotate-12
                        group-hover:scale-110 group-hover:rotate-30 group-hover:translate-x-3 group-hover:-translate-y-3 origin-bottom"
        >
          <Sparkles size={28} strokeWidth={2} className="text-(--accent)" />
        </div>

        <div
          className="-bottom-5 -left-5 absolute flex justify-center items-center bg-(--background)
                        shadow-xl border border-(--foreground)/10 rounded-2xl w-16 h-16 -rotate-12
                        group-hover:scale-110 group-hover:-rotate-30 group-hover:-translate-x-3 group-hover:-translate-y-3 origin-bottom"
        >
          <Gamepad2 size={28} strokeWidth={2} className="text-(--accent)" />
        </div>
      </div>
    </div>
  );
}
