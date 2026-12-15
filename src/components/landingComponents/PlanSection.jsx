import PlanCard from "./utils/PlanCard/PlanCard";
import maximum from "./../../assets/maximum.png";
import fully from "./../../assets/fully.png";
import ddos from "./../../assets/ddos.png";
import bandwidth from "./../../assets/bandwidth.png";
import Reveal from "../shared/Reveal";

export default function PlanSection() {
  const PlansDetails = [
    {
      id: 1,
      imgSrc: maximum,
      title: "Maximum Performance",
      description: "Sample text. Click to select the Text Element.",
    },
    {
      id: 2,
      imgSrc: fully,
      title: "Fully Secure Data Centers",
      description: "Sample text. Click to select the Text Element.",
    },
    {
      id: 3,
      imgSrc: ddos,
      title: "DDoS Attack Prevention",
      description: "Sample text. Click to select the Text Element.",
    },
    {
      id: 4,
      imgSrc: bandwidth,
      title: "Get Unmetered Bandwidth",
      description: "Sample text. Click to select the Text Element.",
    },
  ];

  return (
    <section className="contain">
      <Reveal
        direction="none"
        scale={0.5}
        opacity={1}
        className="text-[clamp(24px,5vw,40px)] font-bold text-center mb-22"
      >
        <h2>Pick your perfect web hosting plan</h2>
      </Reveal>
      <Reveal className="flex flex-col md:flex-row gap-10 justify-center flex-wrap lg:flex-nowrap" >
        {PlansDetails.map((plan) => (
          <PlanCard
            key={plan.id}
            imgSrc={plan.imgSrc}
            title={plan.title}
            description={plan.description}
          />
        ))}
      </Reveal>
    </section>
  );
}
