import { Helmet } from "react-helmet-async";
import PeopleHero from "../../components/sections/talent-and-innovation/people-to-people/PeopleHero";
import Dimensions from "../../components/sections/talent-and-innovation/people-to-people/Dimensions";
import PolicyArchitecture from "../../components/sections/talent-and-innovation/people-to-people/PolicyArchitecture";
import BottomLine from "../../components/sections/talent-and-innovation/people-to-people/BottomLine";

export default function PeopleToPeople() {
  return (
    <>
      <Helmet>
        <title>People-to-People Ties | EU-India Connect</title>
        <meta
          name="description"
          content="Discover the cultural, educational, and social connections bridging Europe and India, from student exchanges to professional networks."
        />
        <meta property="og:title" content="EU-India People-to-People Relations" />
        <meta
          property="og:description"
          content="Strengthening the human bridge between Europe and India through cultural and educational exchange."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://euindiaconnect.com/talent-and-innovation/people-to-people" />
        <link rel="canonical" href="https://euindiaconnect.com/talent-and-innovation/people-to-people" />
      </Helmet>

      <main className="w-full bg-surface dark:bg-slate-950">
        <PeopleHero />
        <Dimensions />
        <PolicyArchitecture />
        <BottomLine />
      </main>
    </>
  );
}