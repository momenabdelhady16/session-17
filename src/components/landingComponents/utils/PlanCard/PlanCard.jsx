import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRightLong } from "@fortawesome/free-solid-svg-icons";

export default function PlanCard({ title, imgSrc, description }) {
  console.log(imgSrc);
  return (
    <div className=" p-6 md:w-[calc((100%-40px)/2)] xl:w-[25%] text-center flex flex-col justify-between">
      <img src={imgSrc} alt="Plan" className="w-[clamp(20%,4vw,25%)] md:w-[clamp(15%,3vw,25%)] lg:w-[clamp(30%,5vw,50%)] h-auto mb-4 mx-auto" />
      <h3 className="text-[clamp(20px,3vw,24px)] font-bold mb-4">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <button className="cursor-pointer text-amber-500 text-[24px] hover:scale-[1.2] transition-all duration-300 ease-in-out w-fit self-center">
        <FontAwesomeIcon icon={faArrowRightLong} />
      </button>
    </div>
  );
}
