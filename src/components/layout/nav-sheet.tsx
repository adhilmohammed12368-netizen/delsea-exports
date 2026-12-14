import { useEffect } from "react";
import { Drawer } from "vaul";
import { useBackToClose } from "@/hooks/nav";
import { useLenis } from "@/components/providers/smooth-scroll-provider";
import { site } from "@/data/site";
import { useNav, NavItem } from "./nav-item";
import { LangSwitch } from "./lang-switch";
import { useT } from "@/i18n/lang";

/** Phone menu: a bottom sheet in thumb reach. Swipe down, Esc or Back closes it. */
export function NavSheet({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const lenis = useLenis();
  const nav = useNav(true);
  const t = useT();
  useBackToClose(open, () => onOpenChange(false));
  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open, lenis]);

  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-deep/30" />
        <Drawer.Content
          data-lenis-prevent
          aria-describedby={undefined}
          className="phone-nav fixed inset-x-0 bottom-0 z-50 max-h-[94dvh] overflow-y-auto overscroll-contain rounded-t-[28px] bg-white px-3 pt-3 pb-[calc(env(safe-area-inset-bottom)+16px)] outline-none"
        >
          <Drawer.Handle className="mx-auto mb-3 !bg-rule" />
          <Drawer.Title className="sr-only">{t("Menu", "菜单")}</Drawer.Title>
          <nav aria-label={t("Main", "主导航")} className="grid gap-0.5">
            {nav.map((i, n) => (
              <Drawer.Close asChild key={i.to}>
                <NavItem
                  to={i.to}
                  style={{ "--i": n } as React.CSSProperties}
                  className="sheet-item headline flex h-14 items-center rounded-2xl px-4 text-[34px] text-deep transition-colors duration-200 active:bg-ice aria-[current=page]:bg-ice aria-[current=page]:text-cobalt"
                >
                  {i.label}
                </NavItem>
              </Drawer.Close>
            ))}
          </nav>
          <div style={{ "--i": 6 } as React.CSSProperties} className="sheet-item mt-3 flex items-center justify-between gap-3 border-t border-rule pt-2 pl-4">
            <p className="text-sm text-muted">
              {t(`${site.city}, ${site.state}. Exporting since ${site.established}.`, `印度喀拉拉邦高知，${site.established} 年起从事出口。`)}
            </p>
            <LangSwitch className="shrink-0" />
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
