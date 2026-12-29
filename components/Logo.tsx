import { Link } from "@/i18n/navigation";

export default function Logo() {
  return (
    <Link
      href="/"
      className="text-2xl font-bold cursor-pointer text-(--accent) hover:text-black dark:hover:text-white hover:**:text-(--accent) dark:hover:**:text-(--accent) transition duration-300 "
    >
      Homi
      <span className="text-black dark:text-white transition duration-300">
        TheCodi
      </span>
    </Link>
  );
}
