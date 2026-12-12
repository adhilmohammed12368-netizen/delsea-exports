import { Link } from "react-router-dom";
import { Seo } from "@/components/Seo";

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found | Delsea Exports" />
      <section className="bg-white pt-[140px] pb-24 md:pt-[180px]">
        <div className="wrap">
          <h1 className="hero-rise headline display-xl max-w-[9ch] text-deep">Lost at sea</h1>
          <p className="hero-rise [animation-delay:120ms] mt-5 max-w-[42ch] text-[17px]">This page doesn't exist or has moved. Head back to the harbour, or browse what we export.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/" className="inline-flex h-12 items-center btn btn-primary px-7">Go to home</Link>
            <Link to="/products" className="inline-flex h-12 items-center btn btn-light px-7">See products</Link>
          </div>
        </div>
      </section>
    </>
  );
}
