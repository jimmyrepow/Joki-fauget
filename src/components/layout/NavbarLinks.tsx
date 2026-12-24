import Link from "next/link";
import { links } from "@/config/links";
import { navLinks, type NavLink } from "@/config/navigation";

function isActive(link: NavLink, pathname: string): boolean {
  if (link.active === false) return false;
  const path = link.matchPath ?? link.href.split("#")[0];
  return path === "/" ? pathname === "/" : pathname.startsWith(path);
}

export function NavbarLinks({
  pathname,
  open,
  onNavigate,
}: {
  pathname: string;
  open: boolean;
  onNavigate: () => void;
}) {
  return (
    <div
      className={`${
        open ? "flex" : "hidden"
      } absolute left-0 top-[72px] w-full flex-col gap-1 border-b border-[#d9cebb] bg-[#FFF5DF] p-5 shadow-lg lg:static lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-1 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
    >
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={onNavigate}
          className={`rounded-lg px-3 py-2 text-[15px] font-medium transition hover:text-[#F27A35] ${
            isActive(link, pathname) ? "text-[#F27A35]" : "text-brand-navy"
          }`}
        >
          {link.label}
        </Link>
      ))}
      <Link
        href={links.consultation}
        onClick={onNavigate}
        className="btn-primary mt-2 lg:ml-3 lg:mt-0 !py-2.5 !px-5"
      >
        Pesan Sekarang
      </Link>
    </div>
  );
}
