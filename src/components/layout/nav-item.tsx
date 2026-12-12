import { Link, useLocation, useNavigate, type LinkProps } from "react-router-dom";
import { useScrollTo } from "@/components/providers/smooth-scroll-provider";

export const NAV = [
  { to: "/products", label: "Products" },
  { to: "/about", label: "About" },
  { to: "/markets", label: "Markets" },
  { to: "/certifications", label: "Certifications" },
  { to: "/contact", label: "Contact" },
] as const;

/** A nav link that scrolls to the top when you tap the page you're on, then resets its filters. */
export function NavItem({ to, onClick, ...rest }: LinkProps & { to: string }) {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const scrollTo = useScrollTo();
  const active = to === "/" ? pathname === "/" : pathname.startsWith(to);

  return (
    <Link
      to={to}
      aria-current={active ? "page" : undefined}
      onClick={(e) => {
        onClick?.(e);
        if (!active) return;
        e.preventDefault();
        if (window.scrollY > 4) scrollTo(0);
        else if (search) navigate(to, { replace: true });
      }}
      {...rest}
    />
  );
}
