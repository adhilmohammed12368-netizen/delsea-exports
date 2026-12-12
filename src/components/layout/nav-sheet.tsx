import { useEffect } from "react";
import { Drawer } from "vaul";
import { useBackToClose } from "@/hooks/nav";
import { useLenis } from "@/components/providers/smooth-scroll-provider";
import { site } from "@/data/site";
import { NAV, NavItem } from "./nav-item";

/** Phone menu: a bottom sheet in thumb reach. Swipe down, Esc or Back closes it. */
export function NavSheet({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const lenis = useLenis();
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
          className="fixed inset-x-0 bottom-0 z-50 rounded-t-[28px] bg-white px-3 pt-3 pb-[calc(env(safe-area-inset-bottom)+16px)] outline-none"
        >
          <Drawer.Handle className="mx-auto mb-3 !bg-rule" />
          <Drawer.Title className="sr-only">Menu</Drawer.Title>
          <nav aria-label="Main" className="grid gap-0.5">
            {[{ to: "/", label: "Home" }, ...NAV].map((i, n) => (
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
          <p style={{ "--i": 6 } as React.CSSProperties} className="sheet-item mt-3 border-t border-rule px-4 pt-4 text-sm text-muted">
            {site.city}, {site.state}. Exporting since {site.established}.
          </p>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
