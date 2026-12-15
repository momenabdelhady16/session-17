import Reveal from "../shared/Reveal";
import {
  AlmaLinuxIcon,
  CentOSIcon,
  DebianIcon,
  FedoraIcon,
  RedHatIcon,
  UbuntuIcon,
} from "./utils/Icons/DestIcons";

export default function Os() {
  return (
    <section className="contain text-center">
      <Reveal
        className="text-[clamp(24px,5vw,40px)] font-bold text-center mb-6"
        direction="left"
      >
        Free OS Setup for Dedicated Servers
      </Reveal>
      <Reveal
        className="text-[clamp(16px,3vw,18px)]"
        direction="left"
        delay={1}
      >
        Need a Custom OS? Duis aute irure dolor in reprehenderit in voluptate
        velit esse cillum dolore eu fugiat
      </Reveal>
      <Reveal className="flex flex-col md:flex-row justify-center lg:justify-between flex-wrap mt-10 gap-12 lg:gap-8">
        <div className="flex gap-4 justify-center items-center text-[24px] font-bold  md:w-[calc((100%-40px)/3)] xl:w-[30%]">
          <DebianIcon />
          <span>Debian</span>
        </div>
        <div className="flex gap-4 justify-center items-center text-[24px] font-bold  md:w-[calc((100%-40px)/3)] xl:w-[30%]">
          <UbuntuIcon />
          <span>Ubuntu</span>
        </div>
        <div className="flex gap-4 justify-center items-center text-[24px] font-bold  md:w-[calc((100%-40px)/3)] xl:w-[30%]">
          <CentOSIcon />
          <span>CentOs</span>
        </div>
        <div className="flex gap-4 justify-center items-center text-[24px] font-bold  md:w-[calc((100%-40px)/3)] xl:w-[30%]">
          <RedHatIcon />
          <span>Red Hat</span>
        </div>
        <div className="flex gap-4 justify-center items-center text-[24px] font-bold  md:w-[calc((100%-40px)/3)] xl:w-[30%]">
          <AlmaLinuxIcon />
          <span>AlmaLinux</span>
        </div>
        <div className="flex gap-4 justify-center items-center text-[24px] font-bold  md:w-[calc((100%-40px)/3)] xl:w-[30%]">
          <FedoraIcon />
          <span>Fedora</span>
        </div>
      </Reveal>
    </section>
  );
}
