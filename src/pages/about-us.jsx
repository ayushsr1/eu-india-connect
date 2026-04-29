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

      <div className="bg-white">

        {/* HERO */}
        <section className="bg-slate-100 py-16">
          <div className="max-w-5xl mx-auto px-6">
            <h1 className="text-4xl md:text-5xl font-semibold text-gray-900">
              About EU–India Connect
            </h1>

            <p className="mt-6 text-lg text-gray-700 max-w-3xl">
              EU–India Connect is a policy-focused digital platform dedicated to
              analysing the strategic partnership between the European Union
              and India across trade, technology, security, climate and connectivity.
            </p>
          </div>
        </section>

        {/* MISSION */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-2xl font-semibold text-gray-900">
              Our Mission
            </h2>

            <p className="mt-6 text-gray-700 leading-relaxed">
              Our mission is to provide structured, evidence-based insights
              into EU–India cooperation, supporting informed dialogue among
              policymakers, researchers, businesses and civil society.
            </p>

            <p className="mt-4 text-gray-700 leading-relaxed">
              By consolidating official documents, analytical commentary
              and data indicators, the platform aims to enhance transparency
              and long-term strategic understanding.
            </p>
          </div>
        </section>

        {/* FOCUS AREAS */}
        <section className="bg-slate-50 py-16">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-semibold text-gray-900 mb-12">
              Focus Areas
            </h2>

            <Grid md={3} gap={10}>
              <Card>
                <CardBody className="p-8">
                  <CardTitle className="mb-4 text-xl">
                    Trade & Investment
                  </CardTitle>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    Analysis of the Free Trade Agreement, investment frameworks
                    and economic integration dynamics.
                  </p>
                </CardBody>
              </Card>

              <Card>
                <CardBody className="p-8">
                  <CardTitle className="mb-4 text-xl">
                    Technology & Security
                  </CardTitle>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    Coverage of the Trade and Technology Council, digital
                    governance, defence cooperation and Indo-Pacific strategy.
                  </p>
                </CardBody>
              </Card>

              <Card>
                <CardBody className="p-8">
                  <CardTitle className="mb-4 text-xl">
                    Climate & Connectivity
                  </CardTitle>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    Insights into sustainable infrastructure, green transition
                    initiatives and strategic corridor projects.
                  </p>
                </CardBody>
              </Card>
            </Grid>

          </div>
        </section>

        {/* APPROACH */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-2xl font-semibold text-gray-900">
              Our Approach
            </h2>

            <p className="mt-6 text-gray-700 leading-relaxed">
              The platform combines institutional documentation with
              structured analytical commentary. Content is organised
              thematically and chronologically to facilitate long-term
              research and policy tracking.
            </p>

            <p className="mt-4 text-gray-700 leading-relaxed">
              We aim to evolve into a comprehensive knowledge hub,
              integrating data dashboards, research briefs and
              interactive policy tools.
            </p>
          </div>
        </section>

        {/* DISCLAIMER */}
        <section className="bg-slate-50 py-16">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Independence & Transparency
            </h2>

            <p className="mt-6 text-gray-700 leading-relaxed">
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
