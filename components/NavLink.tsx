import { Link } from "@/i18n/navigation";

type NavLinkType = {
  linkToOpen: string;
  label: string;
};

export default function NavLink({ linkToOpen, label }: NavLinkType) {
  return (
    <Link
      className="text-(--foreground)/60 hover:text-(--accent) transition duration-300"
      href={linkToOpen}
    >
      {label}
    </Link>
  );
}
