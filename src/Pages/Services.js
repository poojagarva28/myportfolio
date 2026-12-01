import React from "react";
import services from "../Data/Services.json";
import { ServiceIcon } from "../common/Icons";
import Reveal from "../common/Reveal";

const Services = () => (
  <section id="services" className="px-4 scroll-mt-[60px] py-16 md:scroll-mt-0 md:px-[6vw] md:py-20 lg:py-24">
    <div className="mx-auto w-full max-w-[1040px]">
      <h2 className="heading">What I do</h2>
      {/* two smaller cards per row on phones instead of four tall ones */}
      <Reveal className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {services.map((item) => (
          <div
            key={item.id}
            className="group rounded-[20px] border-[5px] border-double border-white bg-black px-3 pb-5 pt-5 text-center sm:px-[18px] sm:pb-[30px] sm:pt-8 text-white outline outline-1 outline-black transition duration-300 hover:scale-[1.03] hover:border-black hover:bg-white hover:text-black"
          >
            <ServiceIcon name={item.icon} />
            <h4 className="text-base font-semibold">{item.servicename}</h4>
            <p className="mt-2.5 text-[12.5px] text-[#bdbdbd] transition-colors duration-300 group-hover:text-muted">
              {item.desc}
            </p>
          </div>
        ))}
      </Reveal>
    </div>
  </section>
);

export default Services;
