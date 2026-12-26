import type { Metadata } from "next";
import ThemeToggle from "@/components/ThemeToggle";
import Image from "next/image";

export const metadata: Metadata = {
  title: {
    absolute: "HomiTheCodi",
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-white p-10 text-black dark:bg-gray-950 dark:text-white">
      <h1 className="mt-8 text-3xl font-bold">Hello Next.js!</h1>
    </main>
  );
}
