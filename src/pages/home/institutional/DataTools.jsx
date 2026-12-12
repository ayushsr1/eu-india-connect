import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, Building2, Database, Euro, Landmark, Search } from "lucide-react";
import { dataTools } from "../../../content/home/home";
import SectionHead from "./SectionHead";

const ICONS = {
  "/explore-trade-data": BarChart3,
  "/misc/hs-codes": Search,
  "/misc/eu-funding-and-tenders": Euro,
  "/tools/company-lookup": Building2,
  "/misc/eu-datasets": Database,
  "/chambers": Landmark,
};

const TONES = [
  "bg-eu-50 text-eu-600 ring-eu-100 group-hover:bg-eu-600 group-hover:text-white",
  "bg-saffron-50 text-saffron-600 ring-saffron-100 group-hover:bg-saffron group-hover:text-white",
  "bg-verified-soft text-verified ring-verified/15 group-hover:bg-verified group-hover:text-white",
];

export default function DataTools() {
  return (
    <section aria-labelledby="tools-h" className="py-16 lg:py-24">
      <div className="wrap">
        <SectionHead
          id="tools-h"
          align="center"
          eyebrow="Live tools"
          title="Data and tools"
          intro="Live lookups against the official registers and datasets, built for trade teams and researchers."
        />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {dataTools.map((t, idx) => {
            const Icon = ICONS[t.link] ?? Database;
            return (
              <li key={t.link}>
                <Link
                  to={t.link}
                  className="group flex h-full flex-col rounded-2xl border border-ink-200/70 bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-eu-200 hover:shadow-xl"
                >
                  <span className={`icon-tile ring-1 transition-colors ${TONES[idx % TONES.length]}`} aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <span className="mt-5 block text-[18px] font-semibold text-ink">{t.title}</span>
                  <span className="mt-2 block flex-1 text-[15px] leading-relaxed text-ink-600">{t.summary}</span>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-eu-700">
                    Open tool
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
