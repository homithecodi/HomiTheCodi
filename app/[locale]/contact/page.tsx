import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
};

export default function Contact() {
  return (
    <main className="bg-white dark:bg-gray-950 min-h-screen text-gray-900 dark:text-white">
      <h1 className="font-bold text-3xl" style={{ color: "var(--accent)" }}>
        Contact
      </h1>
    </main>
  );
}
