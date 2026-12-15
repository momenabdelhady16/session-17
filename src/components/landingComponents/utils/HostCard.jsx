import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowDown } from "@fortawesome/free-solid-svg-icons";
import { Card } from "flowbite-react";

export default function HostCard({ imgSrc, title, price }) {
  return (
    <Card className="w-full h-full p-3 flex flex-col items-center justify-between">
      <img src={imgSrc} alt={title} className="w-2/3  self-center" />
      <p className="text-xl font-semibold">{title}</p>
      <p className="text-amber-500 text-2xl">${price}/mo*</p>
      <FontAwesomeIcon
        icon={faArrowDown}
        className="self-center text-amber-500 text-2xl hover:-translate-y-1"
      />
    </Card>
  );
}
