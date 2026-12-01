import React, { useRef, useState } from "react";
import ProjectData from "../Data/Jsprojects.json";
import { Icon } from "../common/Icons";
import Reveal from "../common/Reveal";
import shoplane from "../assets/img/project1.png";
import jsdashboard from "../assets/img/project2.png";
import dashboard from "../assets/img/project3.png";
import portfolio from "../assets/img/portfolio-v2.jpg";

import coachly from "../assets/img/coachly.jpg";
import djzaame from "../Data/Portfolioimg/djzaame.png";
import luxurysteeldoors from "../Data/Portfolioimg/luxurysteeldoors.png";

const images = {
  shoplane,
  jsdashboard,
  dashboard,
  portfolio,
  coachly,
  djzaame,
  luxurysteeldoors,
};

/* YouTube thumbnail that swaps in the real player only when clicked */
const Video = ({ id, title }) => {
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 h-full w-full border-0"
      />
    );
  }
  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play ${title} video`}
      className="group absolute inset-0 w-full bg-black bg-cover bg-center"
      style={{
        backgroundImage: `url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)`,
      }}
    >
      <span className="absolute left-1/2 top-1/2 grid h-11 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-xl bg-black/80 transition group-hover:bg-black">
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6 fill-white"
          aria-hidden="true"
        >
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
    </button>
  );
};

const Media = ({ project }) => {
  if (project.youtube)
    return <Video id={project.youtube} title={project.title} />;
  if (project.image) {
    return (
      <a
        href={project.live}
        target="_blank"
        rel="noreferrer"
        className="group absolute inset-0 block"
      >
        <img
          src={images[project.image]}
          alt={project.title}
          className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
        />
      </a>
    );
  }
  // no screenshot yet: striped placeholder with a live-demo button
  return (
    <a
      href={project.live}
      target="_blank"
      rel="noreferrer"
      className="group absolute inset-0 flex flex-col items-center justify-center bg-[repeating-linear-gradient(45deg,#000_0_14px,#0d0d0d_14px_28px)] p-5 text-center text-white no-underline"
    >
      <b className="text-[clamp(20px,2.4vw,28px)] font-black">
        {project.title.split(" · ")[0]}
      </b>
      <span className="mt-2 border border-white px-3.5 py-1.5 text-xs font-semibold uppercase transition group-hover:bg-white group-hover:text-black">
        {project.livelabel || "Live demo"}
      </span>
    </a>
  );
};

const CATEGORIES = [
  { id: "nextjs", label: "Next.js" },
  { id: "react", label: "React.js" },
  { id: "javascript", label: "JavaScript" },
  { id: "client", label: "Client Work" },
  { id: "design", label: "Design" },
];

const Jsprojects = () => {
  const [tab, setTab] = useState(CATEGORIES[0].id);
  const refs = useRef({});
  const shown = ProjectData.filter((p) => p.category === tab);

  // left / right arrow keys move between tabs
  const onKeyDown = (e, i) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    const next = CATEGORIES[(i + d + CATEGORIES.length) % CATEGORIES.length].id;
    setTab(next);
    refs.current[next]?.focus();
  };

  return (
    <section
      id="projects"
      className="px-4 scroll-mt-[60px] py-16 md:scroll-mt-0 md:px-[6vw] md:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1040px]">
        <h2 className="heading">Projects</h2>

        <div
          role="tablist"
          aria-label="Project type"
          className="mb-[30px] flex flex-wrap gap-2.5"
        >
          {CATEGORIES.map(({ id, label }, i) => (
            <button
              key={id}
              ref={(el) => (refs.current[id] = el)}
              role="tab"
              id={`pt-${id}`}
              aria-selected={tab === id}
              aria-controls="projects-panel"
              tabIndex={tab === id ? 0 : -1}
              onClick={() => setTab(id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`border border-black px-4 py-[9px] text-[14px] font-semibold leading-none transition md:px-6 md:text-[15px] lg:px-9 ${
                tab === id
                  ? "bg-black text-white"
                  : "bg-white text-black hover:bg-[#f0f0f0]"
              }`}
            >
              {label}
              <span className="ml-1.5 font-normal opacity-60">
                {ProjectData.filter((p) => p.category === id).length}
              </span>
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id="projects-panel"
          aria-labelledby={`pt-${tab}`}
          key={tab}
          className="grid animate-rise-fast gap-x-[30px] gap-y-[34px] md:grid-cols-2"
        >
          {shown.map((project) => (
            <Reveal key={project.id}>
              <h3 className="mb-2.5 text-base font-semibold">
                {project.title}
              </h3>
              <div className="relative aspect-video overflow-hidden border-[3px] border-black bg-black">
                <Media project={project} />
              </div>
              <p className="mb-3 mt-2.5 text-[13.5px] text-muted">
                {project.desc}
                {project.live &&
                  project.codelink &&
                  (project.youtube || project.image) && (
                    <>
                      {" "}
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="underline"
                      >
                        Live demo
                      </a>
                    </>
                  )}
              </p>
              {/* private repos have no codelink, so the button opens the live app */}
              <a
                className="btn w-full"
                href={project.codelink || project.live}
                target="_blank"
                rel="noreferrer"
              >
                {project.codelink ? (
                  <>
                    {project.codelabel || "GitHub code"}
                    <Icon name="github" className="h-4 w-4" />
                  </>
                ) : (
                  project.livelabel || "Open live app →"
                )}
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Jsprojects;
