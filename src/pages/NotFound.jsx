import { Link } from "react-router-dom";
import SEO from "../components/common/SEO";

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page not found"
        description="This page doesn't exist on EU-India Connect."
        noindex
      />
      <div className="w-full bg-slate-50/50 dark:bg-slate-950 py-24 min-h-[60vh]">
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <h1 className="text-3xl md:text-4xl font-light text-slate-900 dark:text-white tracking-tight mb-4">
            Page not found
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mb-8">
            The page you're looking for has moved or never existed.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/" className="px-5 py-2.5 rounded-lg bg-primary text-white text-sm font-semibold">
              Go to the homepage
            </Link>
            <Link to="/sitemap" className="px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200">
              See every page
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
