import Hero from "../components/landingComponents/HeroSection";
import PlanSection from "../components/landingComponents/PlanSection";
import WhoSection from "../components/landingComponents/WhoSection";
import Support from "../components/landingComponents/SupportSection";
import Os from "../components/landingComponents/OSSection";
import WhatPeople from "../components/landingComponents/WhatPeople";
import HostingSection from "../components/landingComponents/HostingSection";
export default function Landing() {
  return (
    <main className="overflow-hidden">
      <Hero />
      <PlanSection />
      <WhoSection />
      <Support />
      <Os />
      <WhatPeople />
      <HostingSection />
    </main>
  );
}
