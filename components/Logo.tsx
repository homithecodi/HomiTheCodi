import { Link } from "@/i18n/navigation";

export default function Logo() {
  return (
    <Link
      href="/"
      className="group text-2xl font-bold cursor-pointer
      text-(--accent) hover:text-black dark:hover:text-white
      transition duration-300"
    >
      Homi
      <span
        className="text-black dark:text-white transition duration-300
        group-hover:text-(--accent)"
      >
        TheCodi
      </span>
    </Link>
  );
}
