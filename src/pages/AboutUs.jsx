import { Link } from "react-router-dom";
import SEO from "../components/common/SEO";

const FOCUS = [
  ["Trade and investment", "The free trade agreement, investment frameworks and the economic integration of the two markets."],
  ["Technology and security", "The Trade and Technology Council, digital governance, defence cooperation and the Indo-Pacific."],
  ["Climate and connectivity", "Sustainable infrastructure, the green transition and strategic corridor projects."],
];

const PEOPLE = [{ name: "Alexandra Čukavac", role: "Head of Public Relations, Balkans", place: "Serbia" }];

function Block({ id, title, children }) {
  return (
    <section aria-labelledby={id} className="grid gap-6 border-t-2 border-ink pt-5 lg:grid-cols-12 lg:gap-10">
      <h2 id={id} className="font-display text-[30px] leading-tight text-ink lg:col-span-4">
        {title}
      </h2>
      <div className="lg:col-span-8">{children}</div>
    </section>
  );
}

export default function AboutUs() {
  return (
    <>
      <SEO
        title="About Us | EU-India Connect Policy & Trade Intelligence"
        description="Discover our mission. EU-India Connect is an independent platform delivering data-driven analysis on the bilateral Free Trade Agreement and strategic pillars"
        canonical="https://euindiaconnect.com/about-us"
      />

      <div className="wrap py-12 lg:py-16">
        <p className="kicker">About</p>
        <h1 className="display mt-2 max-w-3xl text-[clamp(2.5rem,5vw,4rem)] text-ink">About EU–India Connect</h1>
        <p className="mt-5 max-w-3xl text-[20px] leading-relaxed text-ink-700">
          EU–India Connect is an independent platform that follows the strategic partnership between the European Union and India across trade, technology,
          security, climate and connectivity.
        </p>

        <div className="mt-14 space-y-14">
          <Block id="mission-h" title="Mission">
            <div className="space-y-4 text-[17px] leading-relaxed text-ink-700">
              <p>
                We provide structured, sourced information on EU–India cooperation to support informed dialogue among policymakers, researchers, companies and civil
                society.
              </p>
              <p>By bringing official documents, analysis and data together in one place, the platform aims to make the partnership easier to follow over time.</p>
            </div>
          </Block>

          <Block id="focus-h" title="Focus areas">
            <dl className="grid gap-x-8 md:grid-cols-3">
              {FOCUS.map(([name, text]) => (
                <div key={name} className="border-t border-rule py-4 md:border-t-0 md:pt-0">
                  <dt className="text-[17px] font-semibold text-ink">{name}</dt>
                  <dd className="mt-2 text-[15px] leading-relaxed text-ink-700">{text}</dd>
                </div>
              ))}
            </dl>
          </Block>

          <Block id="approach-h" title="Approach">
            <div className="space-y-4 text-[17px] leading-relaxed text-ink-700">
              <p>
                The platform combines institutional documents with analytical commentary. Content is organised by theme and by date so that developments can be
                tracked over the long term.
              </p>
              <p>Alongside the research, we build data tools, an adviser directory and member services for people working between the two markets.</p>
            </div>
          </Block>

          <Block id="people-h" title="People">
            <ul className="grid gap-x-8 md:grid-cols-2">
              {PEOPLE.map((p) => (
                <li key={p.name} className="border-b border-rule py-4">
                  <p className="text-[18px] font-semibold text-ink">{p.name}</p>
                  <p className="mt-1 text-[15px] text-ink-700">{p.role}</p>
                  <p className="meta mt-0.5">{p.place}</p>
                </li>
              ))}
            </ul>
          </Block>

          <Block id="independence-h" title="Independence">
            <p className="text-[17px] leading-relaxed text-ink-700">
              EU–India Connect operates independently and is run by DIALEKTIKA. Views and interpretations on the platform are for information and research purposes.
            </p>
            <p className="mt-6 text-[15px] font-medium">
              <Link to="/contact-us" className="text-eu hover:text-saffron-700">
                Contact us →
              </Link>
            </p>
          </Block>
        </div>
      </div>
    </>
  );
}
