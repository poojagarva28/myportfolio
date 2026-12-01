import React from "react";
import work from "../Data/Work.json";
import Reveal from "../common/Reveal";

const Work = () => (
  <section id="work" className="px-4 scroll-mt-[60px] py-16 md:scroll-mt-0 md:px-[6vw] md:py-20 lg:py-24">
    <div className="mx-auto max-w-[1040px]">
      <h2 className="heading">Work</h2>
      <Reveal>
        {work.map((item) => (
          <div
            key={item.id}
            className="grid gap-1.5 border-b border-black py-[26px] last:border-b-0 md:grid-cols-[240px_1fr] md:gap-6"
          >
            <div className="text-base font-medium">{item.year}</div>
            <div>
              <h5 className="text-lg font-medium leading-snug">{item.companyname}</h5>
              <h6 className="mb-2 mt-0.5 text-sm font-medium italic">{item.position}</h6>
              <ul className="dash-list text-[13.5px]">
                {item.points.map((p) => (
                  <li key={p} className="mb-1">
                    {p}
                  </li>
                ))}
              </ul>
              <div className="dot-list mt-2.5 text-[12.5px] font-semibold">
                {item.stack.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </Reveal>
    </div>
  </section>
);

export default Work;
