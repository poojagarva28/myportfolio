import React from "react";
import profileimg from "../assets/img/profileimg.png";
import Pdf from "../assets/pdf/poojagarva.pdf";
import { Icon } from "../common/Icons";

const socials = [
  {
    href: "https://www.linkedin.com/in/poojagarva/",
    label: "LinkedIn",
    icon: "linkedin",
  },
  { href: "https://github.com/poojagarva28", label: "GitHub", icon: "github" },
  {
    href: "https://www.instagram.com/placesiwandered/",
    label: "Instagram",
    icon: "instagram",
  },
  { href: "mailto:poojagarva123@gmail.com", label: "Email", icon: "mail" },
];

const Home = () => (
  <section
    id="home"
    className="flex items-center overflow-hidden px-4 pb-[70px] pt-[90px] md:min-h-screen md:px-[6vw] md:py-[60px]"
  >
    <div className="mx-auto grid w-full max-w-[1040px] items-center gap-2.5 md:grid-cols-[1.05fr_1fr] md:gap-10">
      {/* photo on the black block */}
      <div className="relative pb-5 pt-[30px] md:pb-[70px] md:pt-10">
        {/* same landing as the original: block slides in, photo flips, icons follow a second later */}
        <div className="absolute -left-4 bottom-10 top-[-30px] z-0 w-[55%] animate-fade-right bg-black md:-bottom-[100vh] md:-left-[100vw] md:-top-[100vh] md:right-[calc(38%+6vw+20px)] md:w-auto" />
        <div className="relative z-[1] ml-[10%] w-[78%] animate-flip-right overflow-hidden rounded-[5px] [backface-visibility:hidden] md:ml-[16%] md:w-[min(360px,80%)]">
          <img
            src={profileimg}
            alt="Pooja Garva"
            width="720"
            height="720"
            className="aspect-square h-auto w-full object-cover"
          />
        </div>
        <div className="relative z-[1] ml-[10%] mt-[18px] flex animate-fade-right-late gap-[22px] md:ml-[calc(16%+min(360px,80%)-150px)]">
          {socials.map(({ href, label, icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              aria-label={label}
              className="text-black transition hover:-translate-y-[3px]"
            >
              <Icon name={icon} />
            </a>
          ))}
        </div>
      </div>

      {/* name, role and buttons */}
      <div className="relative mt-5 animate-fade-right pl-[30px] md:mt-0">
        <span className="absolute left-0 top-0 h-[120px] w-[3px] animate-line-down bg-black" />
        <h1 className="text-[clamp(38px,5vw,56px)] font-black leading-[1.1] text-ink">
          Pooja Garva
        </h1>
        <h2 className="mt-1.5 text-[clamp(22px,2.4vw,30px)] font-semibold">
          Software Engineer
        </h2>
        <p className="mt-3 max-w-[380px] text-sm text-muted">
          I build interfaces that update in real time and still feel calm to
          use.
        </p>
        <div className="mt-[30px] flex flex-wrap gap-2.5">
          <a className="btn" href={Pdf} target="_blank" rel="noreferrer">
            Resume
          </a>
          <a className="btn" href="#contact">
            Hire me
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default Home;
