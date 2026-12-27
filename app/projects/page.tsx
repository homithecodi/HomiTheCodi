import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
};

export default function Projects() {
  return (
    <main className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-white">
      <h1 className="text-3xl font-bold" style={{ color: "var(--accent)" }}>
        Projects Page
      </h1>
    </main>
  );
}
