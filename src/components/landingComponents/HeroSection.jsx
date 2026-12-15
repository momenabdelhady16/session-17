import GetStartedBtn from "./utils/GetStartedBtn/GetStartedBtn";
import Reveal from "../shared/Reveal";

export default function Hero() {
  return (
    <section className="contain overflow-x-clip bg-linear-to-r from-indigo-700 from-30% to-blue-600 to-70% flex flex-col lg:flex-row gap-10 items-center">
      <Reveal
        direction="right"
        className="flex flex-col justify-center gap-4 w-full lg:flex-1"
      >
        <p className="text-white text-[clamp(17px,3vw,20px)] font-bold">
          🔥 Don't miss limited-time savings:
          <span className="text-orange-400 text-[clamp(17px,3vw,20px)]">
            {" "}
            Savings 20%
          </span>
        </p>
        <h1 className="text-white text-[clamp(42px,5vw,64px)] font-semibold leading-[1.15] mb-4">
          Everything for Your Site to Succeed
        </h1>
        <p className="text-white text-[clamp(17px,3vw,19px)] font-semibold">
          Image from{" "}
          <a
            href="#"
            className="text-white underline-offset-8 underline decoration-1 hover:decoration-amber-500"
          >
            Freepik
          </a>
        </p>
        <div className="flex gap-14 md:gap-18 lg:gap-20 mt-4 h-15 items-center">
          <GetStartedBtn
            bg="bg-amber-500"
            text="text-white"
            hover="hover:bg-white hover:text-gray-800"
          />
          <div className="h-full flex flex-col justify-between items-start">
            <span className="text-white text-[clamp(16px,3vw,18px)] font-bold">
              Starting at only
            </span>
            <span className="text-orange-400 font-semibold text-[clamp(16px,3vw,18px)]">
              $4.75/mo*
            </span>
          </div>
        </div>
      </Reveal>

      <Reveal direction="left" className="w-[90%] lg:w-[50%] shrink-0" delay={1}>
        <img
          src="https://assets.nicepagecdn.com/d2cc3eaa/6374224/images/website-min.png"
          alt="Website Preview"
          className="w-full h-auto"
        />
      </Reveal>
    </section>
  );
}