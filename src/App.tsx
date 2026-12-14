import { lazy } from "react";
import { Routes, Route } from "react-router-dom";
import { Layout } from "@/components/Layout";
import Home from "@/pages/Home";

// Home loads up front; other pages download when first visited.
const Featured = lazy(() => import("@/featured/Featured"));
const About = lazy(() => import("@/pages/About"));
const Products = lazy(() => import("@/pages/Products"));
const Markets = lazy(() => import("@/pages/Markets"));
const Certifications = lazy(() => import("@/pages/Certifications"));
const Contact = lazy(() => import("@/pages/Contact"));
const NotFound = lazy(() => import("@/pages/NotFound"));

/** The same pages in English (/) and Chinese (/zh). */
const pages = (base: string) => [
  <Route key={`${base}-home`} path={base || "/"} element={<Home />} />,
  <Route key={`${base}-featured`} path={`${base}/featured`} element={<Featured />} />,
  <Route key={`${base}-about`} path={`${base}/about`} element={<About />} />,
  <Route key={`${base}-products`} path={`${base}/products`} element={<Products />} />,
  <Route key={`${base}-markets`} path={`${base}/markets`} element={<Markets />} />,
  <Route key={`${base}-certs`} path={`${base}/certifications`} element={<Certifications />} />,
  <Route key={`${base}-contact`} path={`${base}/contact`} element={<Contact />} />,
];

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {pages("")}
        {pages("/zh")}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
