import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import PaletteSwitcher from "./PaletteSwitcher";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between bg-white px-8 py-4 text-gray-900 dark:bg-gray-950 dark:text-white">
      <div className="flex gap-6">
        <Link href="/">Home</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/about">About</Link>
      </div>

      <PaletteSwitcher />
      <ThemeToggle />
    </nav>
  );
}
