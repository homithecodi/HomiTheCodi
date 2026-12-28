import { Link } from "@/i18n/navigation";

export default function Logo() {
  return (
    <Link
      href="/"
      className="font-bold cursor-pointer text-(--accent) dark:hover:text-white transition"
    >
      HomiTheCodi
    </Link>
  );
}
