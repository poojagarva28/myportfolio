import React from "react";
import Reveal from "../common/Reveal";
import liftsPhoto from "../assets/img/lifts.jpg";

const stats = [
  { value: "5+", label: "Years building" },
  { value: "60+", label: "Websites shipped" },
  { value: "10+", label: "Interns mentored" },
];

const lifts = [
  { kg: 85, lift: "Squat" },
  { kg: 50, lift: "Bench" },
  { kg: 120, lift: "Deadlift" },
];

const label = "text-[11px] font-semibold uppercase tracking-[2px]";

const About = () => (
  <section id="about" className="section">
    <div className="mx-auto w-full max-w-[1040px]">
      {/* dashed frame (heading inside) with the two spinning squares from tablet up; plain and centred on phones */}
      <Reveal className="relative max-md:text-center md:border-2 md:border-dashed md:border-black md:bg-white md:p-10 lg:p-14">
        <span className="absolute -left-[25px] -top-[25px] hidden h-[50px] w-[50px] animate-wobble bg-black md:block" />
        <span className="absolute -bottom-[12.5px] -right-[12.5px] hidden h-[25px] w-[25px] animate-wobble bg-black md:block" />

        {/* stacked on phones and tablets, two columns from desktop width;
            the heading sits in the left column so the black card starts level with it */}
        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-8">
          {/* at work */}
          <div className="flex flex-col">
            <h2 className="heading">About Me</h2>
            <p className="mb-3">
              I'm a Software Engineer who turns ideas into clean, fast
              interfaces with <strong>Next.js</strong>,{" "}
              <strong>React.js</strong>, <strong>TypeScript</strong> and{" "}
              <strong>Tailwind</strong>.
            </p>
            <p className="mb-3">
              AI is my everyday pair programmer. I nail down the requirement
              first, then build it with <strong>Claude</strong>,{" "}
              <strong>Cursor</strong> and <strong>GitHub Copilot</strong>, so I
              ship faster without cutting corners.
            </p>
            <p className="mb-3">
              Trained as a graphic designer, I sweat the small stuff: the
              spacing, the tests, the page that loads before you blink.
            </p>
            <p className="mb-6">
              Curious, disciplined and unafraid to fail - that's where the real
              growth happens.
            </p>

            <div className=" grid grid-cols-3 border-2 border-black">
              {stats.map(({ value, label: text }) => (
                <div
                  key={text}
                  className="border-r-2 border-black px-2 py-3 text-center last:border-r-0"
                >
                  <b className="block text-2xl font-black leading-[1.1]">
                    {value}
                  </b>
                  <span className="text-[10px] font-semibold uppercase leading-tight tracking-wide md:text-[11px]">
                    {text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* off the keyboard */}
          <div className="flex flex-col bg-black p-6 text-white md:p-8">
            <span className={label}>Off the keyboard</span>
            <h3 className="mt-2 text-[22px] font-black leading-tight">
              I lift heavy things too.
            </h3>
            <p className="mb-6 mt-2 text-sm text-white/85"></p>

            <div className="grid grid-cols-[110px_1fr] items-center gap-5 max-md:grid-cols-[110px_auto] max-md:justify-center">
              <figure className="group border-2 border-white">
                <img
                  src={liftsPhoto}
                  alt="Pooja powerlifting: squat 85 kg, bench press 50 kg, deadlift 120 kg"
                  width="560"
                  height="1217"
                  loading="lazy"
                  className="block h-auto w-full grayscale transition duration-500 group-hover:grayscale-0"
                />
              </figure>
              <ul>
                {lifts.map(({ kg, lift }) => (
                  <li
                    key={lift}
                    className="border-b border-white/25 py-3 first:pt-0 last:border-b-0"
                  >
                    <b className="block text-[26px] font-black leading-none">
                      {kg}
                      <span className="text-sm font-semibold"> kg</span>
                    </b>
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-white/70">
                      {lift}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="https://www.instagram.com/glitchyouneed/"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-1 self-start max-md:self-center border-b border-white/50 pb-0.5 text-[13px] text-white/85 no-underline transition hover:border-white hover:text-white"
            >
              More on Instagram @glitchyouneed →
            </a>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

export default About;
