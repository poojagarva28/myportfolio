import React from "react";
import Reveal from "../common/Reveal";

const stats = [
  { value: "5+", label: "Years building" },
  { value: "60+", label: "Websites shipped" },
  { value: "10+", label: "Interns mentored" },
];

const About = () => (
  <section id="about" className="flex items-center px-4 py-[90px] md:min-h-screen md:px-[6vw] md:py-[110px]">
    <div className="mx-auto w-full max-w-[1040px]">
      <Reveal className="relative flex min-h-[60vh] flex-col items-center justify-center border-2 border-dashed border-black bg-white px-[22px] py-[50px] text-center md:px-[8%] md:py-[60px]">
        {/* the two spinning squares from the original */}
        <span className="absolute -left-[25px] -top-[25px] h-[50px] w-[50px] animate-wobble bg-black" />
        <span className="absolute -bottom-[12.5px] -right-[12.5px] h-[25px] w-[25px] animate-wobble bg-black" />

        <h2 className="mb-[18px] text-[28px] font-semibold">About Me</h2>
        <p className="mb-3 max-w-[760px]">
          I'm a Software Engineer who writes <strong>React</strong>, <strong>Next.js</strong> and{" "}
          <strong>TypeScript</strong>, styles with <strong>Tailwind</strong>, and wires things up
          live with <strong>WebSockets</strong> and SSE. I care about the boring parts too:
          end-to-end tests, clean pull requests, pages that load fast.
        </p>
        <p className="mb-3 max-w-[760px]">
          Right now I'm at <strong>AV DEVS Solutions</strong>, building a Next.js app for a Swiss
          government postal services client. Before that I shipped 60+ responsive websites and
          mentored 10+ interns along the way.
        </p>
        <p className="mb-3 max-w-[760px]">
          I also trained as a graphic designer, so I notice spacing. Off the keyboard you'll find
          me powerlifting or posting{" "}
          <a
            href="https://www.instagram.com/placesiwandered/"
            target="_blank"
            rel="noreferrer"
            className="underline"
          >
            places I wandered
          </a>
          .
        </p>

        <div className="mt-[26px] flex flex-wrap justify-center border-2 border-black">
          {stats.map(({ value, label }) => (
            <div key={label} className="border-r-2 border-black px-4 py-3 last:border-r-0 md:px-[26px] md:py-3.5">
              <b className="block text-2xl font-black leading-[1.1]">{value}</b>
              <span className="text-[11px] font-semibold uppercase tracking-wide">{label}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  </section>
);

export default About;
