import React from "react";
import services from "../Data/Services.json";
import { ServiceIcon } from "../common/Icons";
import Reveal from "../common/Reveal";

const Services = () => (
  <section id="services" className="flex items-center px-4 py-[90px] md:min-h-screen md:px-[6vw] md:py-[110px]">
    <div className="mx-auto w-full max-w-[1040px]">
      <h2 className="heading text-center">What I do</h2>
      <Reveal className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((item) => (
          <div
            key={item.id}
            className="group rounded-[20px] border-[5px] border-double border-white bg-black px-[18px] pb-[30px] pt-8 text-center text-white outline outline-1 outline-black transition duration-300 hover:scale-[1.03] hover:border-black hover:bg-white hover:text-black"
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
