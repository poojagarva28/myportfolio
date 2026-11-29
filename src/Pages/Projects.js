import React from "react";
import djzaame from "../Data/Portfolioimg/djzaame.png";
import luxurysteeldoors from "../Data/Portfolioimg/luxurysteeldoors.png";
import Reveal from "../common/Reveal";

const sites = [
  {
    name: "DJ Zaame",
    kind: "Freelance · Website",
    url: "https://www.djzaame.com",
    label: "www.djzaame.com",
    img: djzaame,
  },
  {
    name: "Luxury Doors",
    kind: "Freelance · Website",
    url: "https://luxury-doors.glitch.me/",
    label: "luxury-doors.glitch.me",
    img: luxurysteeldoors,
  },
  {
    name: "Design Projects",
    kind: "Graphic Design",
    url: "https://docs.google.com/document/d/1GK_aXS9blM2PrBikoTsCWo2ExNTBmcq0BXzB_c5IYxQ/edit?usp=sharing",
    label: "View projects",
    desc: "Work from my graphic design course at Kalapurnam Institute, graded A+.",
  },
];

/* browser-window frame; full-page screenshots scroll on hover like the original */
const Frame = ({ site }) => (
  <a
    href={site.url}
    target="_blank"
    rel="noreferrer"
    className="group relative block h-[340px] overflow-hidden border-[3px] border-t-[30px] border-black text-black no-underline transition duration-700 hover:scale-[1.03] hover:outline hover:outline-[3px] hover:outline-black"
  >
    <span className="absolute -top-[25px] left-2.5 text-[10px] tracking-[2px] text-white" aria-hidden="true">
      ● ● ●
    </span>
    {site.img ? (
      <>
        <img
          src={site.img}
          alt={`${site.name} website`}
          loading="lazy"
          className="w-full group-hover:animate-scrollshot"
        />
        <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-white/95 px-4 py-2.5 text-xs font-semibold">
          <span>{site.name}</span>
          <span>{site.label} →</span>
        </span>
      </>
    ) : (
      <div className="flex h-full flex-col p-[22px]">
        <span className="text-[11px] font-semibold uppercase tracking-wider">{site.kind}</span>
        <h3 className="my-2.5 text-[26px] font-black leading-[1.1]">{site.name}</h3>
        <p className="text-[13.5px] text-muted">{site.desc}</p>
        <div className="mt-[18px] grid gap-[7px]" aria-hidden="true">
          <i className="h-2 w-[85%] bg-[#ececec]" />
          <i className="h-2 w-[65%] bg-[#ececec]" />
          <i className="h-2 w-[75%] bg-[#ececec]" />
        </div>
        <span className="mt-auto border-t border-black pt-3 text-xs font-semibold">{site.label} →</span>
      </div>
    )}
  </a>
);

const Portfolio = () => (
  <section id="portfolio" className="px-4 py-[90px] md:min-h-screen md:px-[6vw] md:py-[110px]">
    <div className="mx-auto max-w-[1040px]">
      <h2 className="heading">Portfolio</h2>
      <div className="grid gap-[30px] sm:grid-cols-2 lg:grid-cols-3">
        {sites.map((site) => (
          <Reveal key={site.name}>
            <Frame site={site} />
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Portfolio;
