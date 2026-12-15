import HostCard from "./utils/HostCard";
import web from "../../assets/web.png";
import wordpress from "../../assets/wordpress.png";
import vps from "../../assets/vps.png";
import dedicated from "../../assets/dedicated.png";
import Reveal from "../shared/Reveal";
export default function HostingSection() {
  const cardsData = [
    {
      id: 1,
      imgSrc: web,
      title: "Web hosting",
      price: 3.75,
    },
    {
      id: 2,
      imgSrc: wordpress,
      title: "WordPress hosting",
      price: 4.6,
    },
    {
      id: 3,
      imgSrc: vps,
      title: "VPS hosting",
      price: 33.99,
    },
    {
      id: 4,
      imgSrc: dedicated,
      title: "Dedicated hosting",
      price: 145.99,
    },
  ];
  return (
    <section className="contain bg-blue-600">
      <h1 className="text-[clamp(32px,5vw,40px)] md:font-semibold text-white">
        Pick your perfect web hosting plan
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 my-10">
        {cardsData.map((item) => {
          return (
            <Reveal
              className="flex flex-col items-center text-center"
              key={item.id}
            >
              <HostCard
                imgSrc={item.imgSrc}
                title={item.title}
                price={item.price}
              />{" "}
            </Reveal>
          );
        })}
      </div>
      <Reveal direction="left">
        <h2 className="text-[clamp(32px,5vw,40px)] md:font-semibold text-white">
          Launch Now & Get a Free $100 Trial Bonus
        </h2>
        <p className="text-white leading-[190%] ">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit nullam nunc
          justo sagittis suscipit ultrices. Sample text. Lorem ipsum dolor sit
          amet, consectetur adipiscing elit nullam nunc justo sagittis suscipit
          ultrices.
        </p>
      </Reveal>
      <form className="flex flex-col gap-2 md:flex-row ">
        <div className="flex items-center grow">
          <label htmlFor="name" className="text-white py-4 pr-3">
            Name
          </label>
          <input
            type="text"
            id="name"
            placeholder="Enter your Name"
            className="py-2 border-b border-b-white placeholder:text-gray-400 w-full"
          />
        </div>
        <div className="flex items-center grow">
          <label htmlFor="email" className="text-white py-4 pr-3">
            Email
          </label>
          <input
            type="email"
            id="email"
            placeholder="Enter a valid email address"
            className="py-2 border-b border-b-white placeholder:text-gray-400 w-full"
          />
        </div>
        <button
          type="submit"
          className="w-full md:max-w-50 py-4 bg-amber-500 rounded-xl text-white font-semibold mt-4 "
        >
          Submit
        </button>
      </form>
    </section>
  );
}
