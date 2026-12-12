import { Suspense, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { RevealObserver } from "@/components/motion/reveal-observer";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { ScrollManager } from "@/components/ScrollManager";
import { Header, TitleProvider } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MobileActionBar } from "@/components/layout/mobile-action-bar";
import { NavSheet } from "@/components/layout/nav-sheet";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { useFocusMode } from "@/hooks/nav";
import { LangSync, useT } from "@/i18n/lang";

export function Layout() {
  const [menu, setMenu] = useState(false);
  const [quote, setQuote] = useState(false);
  const barHidden = useFocusMode(); // phone quote bar is away (contact page, or typing)
  const { pathname } = useLocation();
  const t = useT();
  return (
    <SmoothScrollProvider>
      <TitleProvider>
        <LangSync />
        <ScrollManager />
        <RevealObserver />
        <a
          href="#main"
          className="sr-only z-50 rounded-lg bg-cobalt px-4 py-3 text-white focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
        >
          {t("Skip to content", "跳到正文")}
        </a>
        <Header pinned={menu} />
        <main id="main">
          <Suspense fallback={<div className="min-h-[100svh]" />}>
            {/* keyed by route so each page fades in (opacity only: transforms would break fixed children) */}
            <div key={pathname} className="page-enter">
              <Outlet />
            </div>
          </Suspense>
        </main>
        <Footer />
        <MobileActionBar menuOpen={menu} onMenu={() => setMenu((m) => !m)} open={quote} setOpen={setQuote} />
        <WhatsAppButton hide={quote || menu} low={barHidden} />
        <NavSheet open={menu} onOpenChange={setMenu} />
      </TitleProvider>
    </SmoothScrollProvider>
  );
}
