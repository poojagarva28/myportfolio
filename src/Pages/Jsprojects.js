import React, { useState } from "react";
import ProjectData from "../Data/Jsprojects.json";
import { Icon } from "../common/Icons";
import Reveal from "../common/Reveal";
import shoplane from "../assets/img/project1.png";
import jsdashboard from "../assets/img/project2.png";
import dashboard from "../assets/img/project3.png";

const images = { shoplane, jsdashboard, dashboard };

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
      style={{ backgroundImage: `url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)` }}
    >
      <span className="absolute left-1/2 top-1/2 grid h-11 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-xl bg-black/80 transition group-hover:bg-black">
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-white" aria-hidden="true">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
    </button>
  );
};

const Media = ({ project }) => {
  if (project.youtube) return <Video id={project.youtube} title={project.title} />;
  if (project.image) {
    return (
      <a href={project.live} target="_blank" rel="noreferrer" className="group absolute inset-0 block">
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
      <b className="text-[clamp(20px,2.4vw,28px)] font-black">{project.title.split(" · ")[0]}</b>
      <span className="mt-2 border border-white px-3.5 py-1.5 text-xs font-semibold uppercase transition group-hover:bg-white group-hover:text-black">
        Live demo
      </span>
    </a>
  );
};

const Jsprojects = () => (
  <section id="projects" className="px-4 py-[90px] md:min-h-screen md:px-[6vw] md:py-[110px]">
    <div className="mx-auto max-w-[1040px]">
      <h2 className="heading">Projects</h2>
      <div className="grid gap-x-[30px] gap-y-[34px] md:grid-cols-2">
        {ProjectData.map((project) => (
          <Reveal key={project.id}>
            <h3 className="mb-2.5 text-base font-semibold">{project.title}</h3>
            <div className="relative aspect-video overflow-hidden border-[3px] border-black bg-black">
              <Media project={project} />
            </div>
            <p className="mb-3 mt-2.5 text-[13.5px] text-muted">
              {project.desc}
              {project.live && (project.youtube || project.image) && (
                <>
                  {" "}
                  <a href={project.live} target="_blank" rel="noreferrer" className="underline">
                    Live demo
                  </a>
                </>
              )}
            </p>
            <a className="btn w-full" href={project.codelink} target="_blank" rel="noreferrer">
              {project.codelabel || "GitHub code"}
              <Icon name="github" className="h-4 w-4" />
            </a>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Jsprojects;
