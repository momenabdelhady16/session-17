import Reveal from "../shared/Reveal";
import GetStartedBtn from "./utils/GetStartedBtn/GetStartedBtn";

export default function WhoSection() {
  return (
    <section className="w-full bg-linear-to-b from-indigo-700 from-30% to-blue-600 to-70% flex flex-col md:flex-row">
      <Reveal direction="down" className="w-full md:w-1/2 bg-amber-500 rounded-b-xl md:rounded-bl-none md:rounded-r-xl text-white text-[clamp(20px,3vw,24px)] font-bold text-center p-10 md:py-[70px] lg:py-[130px] flex flex-col gap-4 justify-between items-center">
        <h2 className="text-[clamp(38px,5vw,48px)] font-bold mb-4">
          Who We Are
        </h2>
        <p className="text-[clamp(16px,3vw,18px)] font-semibold leading-[2]">
          Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
          nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
          reprehenderit
        </p>
        <GetStartedBtn
          bg="bg-white"
          text="text-gray-800"
          hover="hover:bg-blue-600"
          border="border-3 border-white"
        />
      </Reveal>

      <Reveal className="w-full md:w-1/2 text-white text-[clamp(20px,3vw,24px)] font-bold text-center p-10 md:py-[70px] lg:py-[130px] flex flex-col gap-4 justify-between items-center">
        <h2 className="text-[clamp(38px,5vw,48px)] font-bold mb-4">
          20+ Years Experience
        </h2>
        <p className="text-[clamp(16px,3vw,18px)] font-semibold leading-[2]">
          Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
          nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
          reprehenderit
        </p>
        <GetStartedBtn
          bg="bg-white"
          text="text-gray-800"
          hover="hover:bg-blue-600"
          border="border-3 border-white"
        />
      </Reveal>
    </section>
  );
}