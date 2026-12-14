import { Link, useLocation, useNavigate, type LinkProps } from "react-router-dom";
import { useScrollTo } from "@/components/providers/smooth-scroll-provider";
import { useLang, toLang } from "@/i18n/lang";

const NAV_ALL = [
  { to: "/featured", en: "Featured", zh: "精选产品" },
  { to: "/products", en: "Products", zh: "产品" },
  { to: "/about", en: "About", zh: "关于我们" },
  { to: "/markets", en: "Markets", zh: "出口市场" },
  { to: "/certifications", en: "Certifications", zh: "资质认证" },
  { to: "/contact", en: "Contact", zh: "联系我们" },
] as const;

/** Main pages, with links and labels in the visitor's language. */
export function useNav(withHome = false) {
  const lang = useLang();
  const items = withHome ? [{ to: "/", en: "Home", zh: "首页" }, ...NAV_ALL] : NAV_ALL;
  return items.map((i) => ({ to: toLang(i.to, lang), label: lang === "zh" ? i.zh : i.en }));
}

/** A nav link that scrolls to the top when you tap the page you're on, then resets its filters. */
export function NavItem({ to, onClick, ...rest }: LinkProps & { to: string }) {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const scrollTo = useScrollTo();
  const active = to === "/" || to === "/zh" ? pathname === to : pathname.startsWith(to);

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
