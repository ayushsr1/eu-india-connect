import { Card, CardTitle, CardBody } from "../components/ui/Card";
import { Grid } from "../components/ui/Grid";
import { Helmet } from "react-helmet-async";

export default function AboutUs() {
  return (
    <>
      <Helmet>
        <title>About EU-India Connect | Policy & Trade Analysis</title>
        <meta
          name="description"
          content="Learn about EU-India Connect, a policy-focused platform analyzing trade, technology, and strategic partnership."
        />
        <meta property="og:title" content="About EU–India Connect" />
        <meta property="og:description" content="Policy platform analysing EU–India relations" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://euindiaconnect.com/about-us" />
        <link rel="canonical" href="https://euindiaconnect.com/about-us" />
      </Helmet>

      <div className="flex flex-col w-full overflow-hidden">
        {/* HERO */}
        <section className="section bg-surface border-b border-border">
          <div className="section-container">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
              About EU–India Connect
            </h1>
            <p className="mt-6 text-lg text-slate-600 max-w-3xl font-medium leading-relaxed">
              EU–India Connect is a policy-focused digital platform dedicated to
              analysing the strategic partnership between the European Union
              and India across trade, technology, security, climate and connectivity.
            </p>
          </div>
        </section>

        {/* MISSION */}
        <section className="section bg-white">
          <div className="section-container max-w-4xl">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-8">
              Our Mission
            </h2>
            <div className="space-y-6">
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                Our mission is to provide structured, evidence-based insights
                into EU–India cooperation, supporting informed dialogue among
                policymakers, researchers, businesses and civil society.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                By consolidating official documents, analytical commentary
                and data indicators, the platform aims to enhance transparency
                and long-term strategic understanding.
              </p>
            </div>
          </div>
        </section>

        {/* FOCUS AREAS */}
        <section className="section bg-surface border-y border-border">
          <div className="section-container">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-12">
              Focus Areas
            </h2>
            <Grid md={3} gap={8}>
              <Card className="hover:border-primary/50 transition-all duration-300">
                <CardBody className="p-8">
                  <CardTitle className="mb-4 text-xl font-bold text-slate-900">
                    Trade & Investment
                  </CardTitle>
                  <p className="text-[15px] text-slate-600 leading-relaxed font-medium">
                    Analysis of the Free Trade Agreement, investment frameworks
                    and economic integration dynamics.
                  </p>
                </CardBody>
              </Card>

              <Card className="hover:border-primary/50 transition-all duration-300">
                <CardBody className="p-8">
                  <CardTitle className="mb-4 text-xl font-bold text-slate-900">
                    Technology & Security
                  </CardTitle>
                  <p className="text-[15px] text-slate-600 leading-relaxed font-medium">
                    Coverage of the Trade and Technology Council, digital
                    governance, defence cooperation and Indo-Pacific strategy.
                  </p>
                </CardBody>
              </Card>

              <Card className="hover:border-primary/50 transition-all duration-300">
                <CardBody className="p-8">
                  <CardTitle className="mb-4 text-xl font-bold text-slate-900">
                    Climate & Connectivity
                  </CardTitle>
                  <p className="text-[15px] text-slate-600 leading-relaxed font-medium">
                    Insights into sustainable infrastructure, green transition
                    initiatives and strategic corridor projects.
                  </p>
                </CardBody>
              </Card>
            </Grid>
          </div>
        </section>

        {/* APPROACH */}
        <section className="section bg-white">
          <div className="section-container max-w-4xl">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-8">
              Our Approach
            </h2>
            <div className="space-y-6">
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                The platform combines institutional documentation with
                structured analytical commentary. Content is organised
                thematically and chronologically to facilitate long-term
                research and policy tracking.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                We aim to evolve into a comprehensive knowledge hub,
                integrating data dashboards, research briefs and
                interactive policy tools.
              </p>
            </div>
          </div>
        </section>

        {/* DISCLAIMER */}
        <section className="section bg-surface border-t border-border">
          <div className="section-container max-w-4xl">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight mb-6">
              Independence & Transparency
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed font-medium">
              EU–India Connect operates as an independent analytical
              platform. All views and interpretations presented are
              intended for informational and research purposes.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
