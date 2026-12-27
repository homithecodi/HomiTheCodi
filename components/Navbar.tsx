import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import PaletteSwitcher from "./PaletteSwitcher";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between bg-white px-8 py-4 text-gray-900 dark:bg-gray-950 dark:text-white border-b-4 border-b-(--accent)">
      <Link
        href="/"
        className="font-bold cursor-pointer"
        style={{ color: "var(--accent)" }}
      >
        HomiTheCodi
      </Link>
      <div className="flex justify-center items-center gap-4">
        <div className="flex gap-6">
          <Link className="hover:text-(--accent)" href="/">
            Home
          </Link>
          <Link className="hover:text-(--accent)" href="/projects">
            Projects
          </Link>
          <Link className="hover:text-(--accent)" href="/about">
            About
          </Link>
        </div>

        <PaletteSwitcher />
        <ThemeToggle />
      </div>
    </nav>
  );
}
