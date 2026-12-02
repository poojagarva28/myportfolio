import React from "react";
import profileimg from "../assets/img/profileimg.png";
import Pdf from "../assets/pdf/poojagarva.pdf";
import { Icon } from "../common/Icons";
import socials from "../common/socials";

const SocialLinks = ({ className }) => (
  <div className={className}>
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
);

/*
 * Phones: a centred profile. Round photo, "Hello, I'm", name, role,
 * tagline and two buttons side by side, all centred. No social icons
 * here on phones: they're already in the phone menu.
 * Tablets: photo on its black block stacked above the text.
 * Desktop: the two halves side by side.
 */
const Home = () => (
  <section
    id="home"
    className="flex items-center overflow-hidden px-4 pb-10 pt-[100px] md:min-h-screen md:px-[6vw] md:py-[60px]"
  >
    <div className="mx-auto grid w-full max-w-[1040px] items-center gap-6 md:max-w-[520px] md:gap-2.5 lg:max-w-[1040px] lg:grid-cols-[1.05fr_1fr] lg:gap-10">
      {/* photo (on the black block from tablet up) */}
      <div className="relative md:pb-5 md:pt-[30px] lg:pb-[70px] lg:pt-10">
        {/* same landing as the original: block slides in, photo flips, icons follow a second later */}
        <div className="absolute z-0 hidden animate-fade-right bg-black md:-left-[100vw] md:bottom-10 md:right-[45%] md:top-[-30px] md:block lg:-bottom-[100vh] lg:-left-[100vw] lg:-top-[100vh] lg:right-[calc(38%+6vw+20px)]" />
        <div className="relative z-[1] mx-auto h-[180px] w-[180px] animate-flip-right overflow-hidden rounded-full [backface-visibility:hidden] md:ml-[10%] md:mr-0 md:h-auto md:w-[78%] md:max-w-[360px] md:rounded-[5px] lg:ml-[16%] lg:w-[min(360px,80%)]">
          {/* the file is 720px with transparent margins and a white offset frame
              around a 589px photo (x 81–670, y 51–640). On phones, size and
              shift the image so just the photo fills the circle. */}
          <img
            src={profileimg}
            alt="Pooja Garva"
            width="720"
            height="720"
            className="absolute left-[-14%] top-[-9%] aspect-square h-auto w-[123%] max-w-none md:static md:w-full md:max-w-full md:object-cover"
          />
        </div>
        <SocialLinks className="relative z-[1] ml-[10%] mt-[18px] hidden animate-fade-right-late gap-[22px] md:flex lg:ml-[calc(16%+min(360px,80%)-150px)]" />
      </div>

      {/* name, role and buttons: centred on phones */}
      <div className="relative animate-fade-right text-center md:mt-5 md:pl-[30px] md:text-left lg:mt-0">
        <span className="absolute left-0 top-0 hidden h-[120px] w-[3px] animate-line-down bg-black md:block" />
        <p className="mb-1 text-sm text-muted md:hidden">Hello, I'm</p>
        <h1 className="text-[32px] font-black leading-[1.1] text-ink md:text-[clamp(38px,5vw,56px)]">
          Pooja Garva
        </h1>
        <h2 className="mt-1.5 text-lg font-semibold text-muted md:text-[clamp(22px,2.4vw,30px)] md:text-ink">
          Software Engineer
        </h2>
        <p className="mx-auto mt-3 max-w-[300px] text-sm text-muted md:mx-0 md:max-w-[380px]">
          Clarity is my new favourite feature. Users never see it, but they
          always feel it.
        </p>
        {/* skills line, hidden for now
        <p className="mt-3 text-[11px] font-semibold uppercase tracking-[1.5px] text-muted">
          Next.js · React.js · TypeScript · AI-assisted development
        </p>
        */}
        {/* phones: two buttons side by side, "Hire me" solid */}
        <div className="mt-6 flex flex-wrap justify-center gap-2.5 md:mt-[30px] md:justify-start">
          <a
            className="btn px-6 md:px-7"
            href={Pdf}
            target="_blank"
            rel="noreferrer"
          >
            Resume
          </a>
          <a
            className="btn px-6 max-md:bg-black max-md:text-white md:px-7"
            href="#contact"
          >
            Hire me
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default Home;
