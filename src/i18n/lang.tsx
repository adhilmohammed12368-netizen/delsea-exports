import { useCallback, useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { products, type Product } from "@/data/products";
import { certifications, directors, processStages } from "@/data/site";
import { continents } from "@/components/markets/data";
import { ZH_CERTS, ZH_CONTINENTS, ZH_COUNTRIES, ZH_DIRECTORS, ZH_FORMS, ZH_PRODUCTS, ZH_STAGES } from "./zh";

/**
 * Two languages: English at /, Simplified Chinese under /zh.
 * The URL is the source of truth, so every page has a shareable link in each language.
 */
export type Lang = "en" | "zh";
const STORE = "delsea-lang";

export const langOf = (pathname: string): Lang => (pathname === "/zh" || pathname.startsWith("/zh/") ? "zh" : "en");
/** "/zh/products" -> "/products" */
export const stripLang = (pathname: string) => (langOf(pathname) === "zh" ? pathname.slice(3) || "/" : pathname);
/** "/products?cat=x" in the given language */
export const toLang = (to: string, lang: Lang) => (lang === "zh" ? (to === "/" ? "/zh" : to.startsWith("/?") ? `/zh${to.slice(1)}` : `/zh${to}`) : to);

export function useLang(): Lang {
  return langOf(useLocation().pathname);
}

/** t("English", "中文"): picks the visitor's language. */
export function useT() {
  const lang = useLang();
  return useCallback((en: string, zh: string) => (lang === "zh" ? zh : en), [lang]);
}

/** Turns a site path into the same path in the current language. */
export function useLp() {
  const lang = useLang();
  return useCallback((to: string) => toLang(to, lang), [lang]);
}

/** Go to the same page in the other language, and remember the choice. */
export function useSwitchLang() {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const lang = langOf(pathname);
  return useCallback(() => {
    const next: Lang = lang === "zh" ? "en" : "zh";
    try {
      localStorage.setItem(STORE, next);
    } catch {
      /* private mode: the link still carries the language */
    }
    navigate(toLang(stripLang(pathname), next) + search + hash, { replace: true });
  }, [lang, pathname, search, hash, navigate]);
}

/**
 * Keeps <html lang>, the language links in <head>, and the remembered choice in step.
 * On a first visit to an English page it moves Chinese-language browsers (or a saved
 * "zh" choice) to the Chinese page once.
 */
export function LangSync() {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const lang = langOf(pathname);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(STORE);
    } catch {
      /* ignore */
    }
    const wantsZh = saved ? saved === "zh" : navigator.languages?.some((l) => l.toLowerCase().startsWith("zh"));
    if (lang === "en" && wantsZh) navigate(toLang(pathname, "zh") + search + hash, { replace: true });
    // first load only
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    const base = stripLang(pathname);
    for (const [hl, href] of [
      ["en", base],
      ["zh-CN", toLang(base, "zh")],
      ["x-default", base],
    ] as const) {
      let el = document.head.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${hl}"]`);
      if (!el) {
        el = document.createElement("link");
        el.rel = "alternate";
        el.hreflang = hl;
        document.head.appendChild(el);
      }
      el.href = new URL(href, window.location.origin).href;
    }
  }, [lang, pathname]);

  return null;
}

/* ---------- data in the current language ---------- */

const formZh = (f: string, cat: Product["category"]) =>
  cat === "cephalopod" && f === "Fillet" ? "切片" : (ZH_FORMS[f] ?? f);

export function useProducts(): Product[] {
  const lang = useLang();
  return useMemo(
    () =>
      lang === "en"
        ? products
        : products.map((p) => {
            const z = ZH_PRODUCTS[p.slug];
            return z ? { ...p, name: z.name, description: z.description, forms: p.forms.map((f) => formZh(f, p.category)) } : p;
          }),
    [lang],
  );
}

export function useCertifications() {
  const lang = useLang();
  return useMemo(
    () => (lang === "en" ? certifications : certifications.map((c) => ({ ...c, ...ZH_CERTS[c.code] }))),
    [lang],
  );
}

export function useDirectors() {
  const lang = useLang();
  return useMemo(
    () => (lang === "en" ? directors : directors.map((d) => ({ ...d, ...ZH_DIRECTORS[d.name] }))),
    [lang],
  );
}

export function useStages() {
  const lang = useLang();
  return useMemo(() => (lang === "en" ? processStages : ZH_STAGES), [lang]);
}

/** Regions and countries with display names in the current language. `en` keeps the English name for map matching. */
export function useContinents() {
  const lang = useLang();
  return useMemo(
    () =>
      continents.map((c) => ({
        ...c,
        name: lang === "zh" ? ZH_CONTINENTS[c.id]?.name ?? c.name : c.name,
        tagline: lang === "zh" ? ZH_CONTINENTS[c.id]?.tagline ?? c.tagline : c.tagline,
        countries: c.countries.map((k) => ({
          ...k,
          en: k.name,
          name: lang === "zh" ? ZH_COUNTRIES[k.code]?.name ?? k.name : k.name,
          note: lang === "zh" ? ZH_COUNTRIES[k.code]?.note ?? k.note : k.note,
        })),
      })),
    [lang],
  );
}
