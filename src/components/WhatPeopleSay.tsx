import { FiArrowUpRight } from "react-icons/fi";

import avatar1 from "../assets/avatar1.png";
import avatar2 from "../assets/avatar2.png";
import avatar3 from "../assets/avatar3.png";
import avatar4 from "../assets/avatar4.png";

const testimonials = [
  {
    quote:
      "He Understands People — And That Changes Everything.",
    name: "Dr. Goldwad",
    role: "The Smile Architect",
    image: avatar1,
  },
  {
    quote:
      "Working With Alkesh Doesn't Feel Like Outsourcing. It Feels Like Building Together.",
    name: "Suman Vyas",
    role: "Project Head, DigiiHost",
    image: avatar2,
  },
  {
    quote:
      "He Never Talks About Trends. He Talks About Truth. And Somehow, That Always Works.",
    name: "Siddhant Jadhav",
    role: "Graphics & Content Lead",
    image: avatar3,
  },
  {
    quote:
      "We Didn't Just Find A Brand Partner. We Found A Long-Term Thinker.",
    name: "Rahul Sharma",
    role: "Founder",
    image: avatar4,
  },
];

const WhatPeopleSay = () => {
  return (
    <section className="w-full bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-16 xl:px-20">
        <h2 className="mb-12 text-center text-[28px] font-bold text-[#3F474B] sm:text-[34px] lg:mb-20 lg:text-[42px]">
          What People Say
        </h2>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 xl:grid-cols-4">

          {testimonials.map((item, index) => (
            <div key={index}>

              <p className="min-h-[100px] text-[15px] leading-7 text-[#4A4A4A] sm:text-[16px] lg:text-[17px]">
                "{item.quote}"
              </p>

              <div className="mt-8 flex items-center gap-3">

                <img
                  src={item.image}
                  alt={item.name}
                  className="h-12 w-12 rounded-full object-cover sm:h-14 sm:w-14"
                />

                <div>
                  <h4 className="text-[15px] font-semibold text-[#052C27] sm:text-[16px]">
                    {item.name}
                  </h4>

                  <p className="text-[12px] text-[#777] sm:text-[13px]">
                    {item.role}
                  </p>
                </div>

              </div>

            </div>
          ))}

        </div>
        <div className="mt-14 flex justify-center lg:mt-20">

          <div className="flex items-center rounded-full border border-[#E5E5E5] bg-white px-3 py-2 shadow-sm">

            <div className="flex -space-x-3">

              {[avatar1, avatar2, avatar3, avatar4].map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`Avatar ${index + 1}`}
                  className="h-9 w-9 rounded-full border-2 border-white object-cover sm:h-10 sm:w-10"
                />
              ))}

            </div>

            <span className="mx-3 text-[14px] font-medium text-[#555]">
              More
            </span>

            <button className="flex h-9 w-9 items-center justify-center rounded-full bg-[#052C27] text-white transition hover:scale-105">
              <FiArrowUpRight size={18} />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
};

export default WhatPeopleSay;