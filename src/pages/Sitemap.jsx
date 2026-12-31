import SEO from "../components/common/SEO";
import { Link } from "react-router-dom";
import { MENUS, isExternal } from "../content/navigation";

// Pages that are reachable but not in the main navigation.
const OTHER = {
  id: "other",
  label: "Other pages",
  intro: "Pages linked from inside the site rather than from the main menu.",
  groups: [
    {
      title: "More",
      links: [
        { name: "Home", path: "/" },
        { name: "Trade data insights", path: "/tradedata" },
        { name: "EU statistics", path: "/misc/eu-stats" },
        { name: "European culture and heritage", path: "/misc/european-culture-and-heritage" },
      ],
    },
  ],
};

function PageLink({ link }) {
  const label = <span className="text-[16px] font-medium text-ink group-hover:text-saffron-700">{link.name}</span>;
  const desc = link.desc && <span className="mt-0.5 block text-[14px] leading-snug text-ink-500">{link.desc}</span>;
  return isExternal(link.path) ? (
    <a href={link.path} className="group block py-2">
      {label} <span aria-hidden="true" className="text-ink-400">↗</span>
      {desc}
    </a>
  ) : (
    <Link to={link.path} className="group block py-2">
      {label}
      {desc}
    </Link>
  );
}

export default function Sitemap() {
  return (
    <>
      <SEO
        title="Sitemap: All Pages"
        description="Every page on EU-India Connect, grouped as in the main menu: topics, analysis, data and tools, and the network of people and membership."
        canonical="https://euindiaconnect.com/sitemap"
      />

      <div className="wrap py-12 lg:py-16">
        <p className="kicker">About</p>
        <h1 className="display mt-2 text-[clamp(2.25rem,4.5vw,3.5rem)] text-ink">Sitemap</h1>
        <p className="mt-4 max-w-2xl text-[18px] leading-relaxed text-ink-700">
          Every page on the site, grouped the same way as the main menu.
        </p>

        <div className="mt-12">
          {[...MENUS, OTHER].map((menu) => (
            <section key={menu.id} aria-labelledby={`sm-${menu.id}`} className="grid gap-6 border-t-2 border-ink py-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 id={`sm-${menu.id}`} className="display text-[28px] leading-tight text-ink">
                  {menu.label}
                </h2>
                <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-ink-700">{menu.intro}</p>
              </div>
              <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
                {menu.groups.map((group) => (
                  <div key={group.title}>
                    <h3 className="border-b border-rule pb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-500">{group.title}</h3>
                    <ul className="mt-1">
                      {group.links.map((link) => (
                        <li key={link.path}>
                          <PageLink link={link} />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
