import WhatCard from "./utils/WhatCard/WhatCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { useState } from "react";

import "swiper/css";
import "swiper/css/navigation";
import Reveal from "../shared/Reveal";

export default function WhatPeople() {
  const reviews = [
    {
      id: 1,
      paragraph:
        "Proin sed libero enim sed faucibus turpis. At imperdiet dui accumsan sit amet nulla facilisi morbi tempus. Ut sem nulla pharetra diam sit amet nisl.",
      name: "Stella Larson",
    },
    {
      id: 2,
      paragraph:
        "Proin sed libero enim sed faucibus turpis. At imperdiet dui accumsan sit amet nulla facilisi morbi tempus. Ut sem nulla pharetra diam sit amet nisl.",
      name: "Nick Jhonson",
    },
    {
      id: 3,
      paragraph:
        "Proin sed libero enim sed faucibus turpis. At imperdiet dui accumsan sit amet nulla facilisi morbi tempus. Ut sem nulla pharetra diam sit amet nisl.",
      name: "Scott Smith",
    },
    {
      id: 4,
      paragraph:
        "Proin sed libero enim sed faucibus turpis. At imperdiet dui accumsan sit amet nulla facilisi morbi tempus. Ut sem nulla pharetra diam sit amet nisl.",
      name: "Harvey Paredes",
    },
    {
      id: 5,
      paragraph:
        "Proin sed libero enim sed faucibus turpis. At imperdiet dui accumsan sit amet nulla facilisi morbi tempus. Ut sem nulla pharetra diam sit amet nisl.",
      name: "Frances Lloyd",
    },
    {
      id: 6,
      paragraph:
        "Proin sed libero enim sed faucibus turpis. At imperdiet dui accumsan sit amet nulla facilisi morbi tempus. Ut sem nulla pharetra diam sit amet nisl.",
      name: "Glenda Burris",
    },
  ];
  const [swiper, setSwiper] = useState(null);

  return (
    <section className="contain bg-orange-50 p-14 flex flex-col gap-8">
      <Reveal
        className="text-3xl text-center font-semibold mb-6"
        scale={0.5}
        direction="none"
      >
        What People Say?
      </Reveal>
      <Reveal>
        <Swiper
          onSwiper={setSwiper}
          slidesPerView={1}
          spaceBetween={16}
          className="block w-full"
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {reviews.map((review) => {
            return (
              <SwiperSlide className="w-full block" key={review.id}>
                <WhatCard p={review.paragraph} author={review.name} />
              </SwiperSlide>
            );
          })}
        </Swiper>
        <div className="flex justify-center mt-4">
          <button
            onClick={() => swiper?.slidePrev()}
            className="h-10 w-20 rounded-l-full bg-orange-300 text-white text-2xl font-semibold shadow hover:bg-orange-600"
            aria-label="Previous"
          >
            ‹
          </button>
          <button
            onClick={() => swiper?.slideNext()}
            className="h-10 w-20 rounded-r-full bg-orange-300 text-white text-2xl font-semibold shadow hover:bg-orange-600"
            aria-label="Next"
          >
            ›
          </button>
        </div>
      </Reveal>
    </section>
  );
}
