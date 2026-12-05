import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import ProjectData from "../Data/Jsprojects.json";
import { Icon } from "../common/Icons";
import shoplane from "../assets/img/project1.png";
import dashboard from "../assets/img/project3.png";
import portfolio from "../assets/img/portfolio-v2.jpg";

import coachly from "../assets/img/coachly.jpg";
import djzaame from "../Data/Portfolioimg/djzaame.png";
import luxurysteeldoors from "../Data/Portfolioimg/luxurysteeldoors.png";

import djzaamePreview from "../assets/img/folders/djzaame.jpg";
import luxurysteeldoorsPreview from "../assets/img/folders/luxurysteeldoors.jpg";

const images = {
  shoplane,
  dashboard,
  portfolio,
  coachly,
  djzaame,
  luxurysteeldoors,
};

/* the folders are always on screen, so they use small copies of the two
   very large client screenshots (17 MB each) instead of the originals */
const previews = {
  ...images,
  djzaame: djzaamePreview,
  luxurysteeldoors: luxurysteeldoorsPreview,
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

/* each folder: its label, a one-line description and two icons for the tab
   (a string is drawn as text, anything else is an Icon name) */
const CATEGORIES = [
  {
    id: "nextjs",
    label: "Next.js",
    desc: "Full-stack apps with logins, databases and live updates.",
    icons: [{ text: "N" }, { icon: "database" }],
  },
  {
    id: "react",
    label: "React.js",
    desc: "Interfaces and dashboards built with React.",
    icons: [{ icon: "react" }, { icon: "chart" }],
  },
  {
    id: "javascript",
    label: "JavaScript",
    desc: "Smaller builds and experiments in plain JavaScript.",
    icons: [{ text: "JS" }, { icon: "brackets" }],
  },
  {
    id: "client",
    label: "Client Work",
    desc: "Freelance websites for real businesses.",
    icons: [{ icon: "briefcase" }, { icon: "globe" }],
  },
  {
    id: "design",
    label: "Design",
    desc: "Graphic design coursework, graded A+.",
    icons: [{ icon: "pen" }, { icon: "swatch" }],
  },
];

/* the card for one project, as it appears in the popup */
const ProjectCard = ({ project }) => (
  <article>
    <h4 className="mb-2.5 text-base font-semibold">{project.title}</h4>
    <div className="relative aspect-video overflow-hidden border-[3px] border-black bg-black">
      <Media project={project} />
    </div>
    <p className="mb-3 mt-2.5 text-[13.5px] text-muted">{project.desc}</p>
    <a className="btn w-full" href={project.live} target="_blank" rel="noreferrer">
      {project.livelabel || "Open live app →"}
    </a>
  </article>
);

/* Pages for the Design folder, which has no screenshots: small drawings of
   design work instead of the striped placeholder. Greyscale like the other
   folders' screenshots, in colour on hover. */
const DESIGN_PAGES = [
  // back: pen tool drawing a curve
  <svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" key="pen">
    <rect width="160" height="120" fill="#fafafa" />
    <path d="M0 30h160M0 60h160M0 90h160M40 0v120M80 0v120M120 0v120" stroke="#ececec" />
    <path d="M24 92 C 50 20, 90 20, 112 62 S 140 100, 148 40" fill="none" stroke="#222" strokeWidth="2.5" />
    <path d="M24 92 L 44 46 M112 62 L 96 36 M112 62 L 128 88" stroke="#2F80ED" strokeWidth="1.2" />
    <circle cx="44" cy="46" r="2.5" fill="#2F80ED" />
    <circle cx="96" cy="36" r="2.5" fill="#2F80ED" />
    <circle cx="128" cy="88" r="2.5" fill="#2F80ED" />
    <rect x="20" y="88" width="8" height="8" fill="#fff" stroke="#222" strokeWidth="1.5" />
    <rect x="108" y="58" width="8" height="8" fill="#2F80ED" stroke="#222" strokeWidth="1.5" />
    <rect x="144" y="36" width="8" height="8" fill="#fff" stroke="#222" strokeWidth="1.5" />
  </svg>,
  // middle: type specimen and colour swatches
  <svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" key="type">
    <rect width="160" height="120" fill="#fff" />
    <text x="14" y="62" fontFamily="Georgia, serif" fontSize="46" fill="#111">Aa</text>
    <rect x="16" y="76" width="54" height="4" fill="#222" />
    <rect x="16" y="85" width="40" height="3" fill="#aaa" />
    <rect x="16" y="92" width="46" height="3" fill="#aaa" />
    <rect x="88" y="22" width="26" height="26" rx="3" fill="#F1642E" />
    <rect x="120" y="22" width="26" height="26" rx="3" fill="#F6C945" />
    <rect x="88" y="54" width="26" height="26" rx="3" fill="#2F80ED" />
    <rect x="120" y="54" width="26" height="26" rx="3" fill="#27AE60" />
    <rect x="88" y="86" width="26" height="26" rx="3" fill="#9B51E0" />
    <rect x="120" y="86" width="26" height="26" rx="3" fill="#222" />
  </svg>,
  // front: a Photoshop-style editor with a poster on the canvas
  <svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" key="editor">
    <rect width="160" height="120" fill="#f2f2f2" />
    <rect width="160" height="10" fill="#e1e1e1" />
    <circle cx="6" cy="5" r="2" fill="#c2c2c2" />
    <circle cx="12" cy="5" r="2" fill="#c2c2c2" />
    <circle cx="18" cy="5" r="2" fill="#c2c2c2" />
    <rect y="10" width="14" height="110" fill="#e8e8e8" />
    {[16, 28, 40, 52, 64, 76].map((y) => (
      <rect key={y} x="4" y={y} width="6" height="6" rx="1" fill="#9a9a9a" />
    ))}
    <rect x="128" y="10" width="32" height="110" fill="#eaeaea" />
    {[18, 30, 42, 54].map((y, i) => (
      <g key={y}>
        <rect x="131" y={y} width="26" height="9" fill={i === 0 ? "#d6e4ff" : "#fff"} stroke="#d2d2d2" />
        <rect x="133" y={y + 2} width="5" height="5" fill={["#F1642E", "#2F80ED", "#F6C945", "#222"][i]} />
        <rect x="140" y={y + 3.5} width="14" height="2" fill="#bbb" />
      </g>
    ))}
    <rect x="22" y="16" width="98" height="98" fill="#fff" stroke="#dcdcdc" />
    <rect x="70" y="30" width="40" height="34" fill="#2F80ED" />
    <path d="M30 78 L52 40 L74 78 Z" fill="#F6C945" />
    <circle cx="56" cy="52" r="17" fill="#F1642E" />
    <rect x="38" y="34" width="36" height="36" fill="none" stroke="#2F80ED" strokeWidth="1" strokeDasharray="2 2" />
    {[[38, 34], [74, 34], [38, 70], [74, 70]].map(([x, y]) => (
      <rect key={`${x}-${y}`} x={x - 2} y={y - 2} width="4" height="4" fill="#fff" stroke="#2F80ED" />
    ))}
    <rect x="30" y="88" width="54" height="5" fill="#222" />
    <rect x="30" y="97" width="36" height="3" fill="#999" />
  </svg>,
];

/* A folder with the category's screenshots peeking out the top.
   The front page shows the first screenshot, the middle one the second;
   the back page (and any missing screenshot) is the striped placeholder.
   The Design folder shows design drawings instead. */
const Folder = ({ category, count, open, onOpen }) => {
  const shots = ProjectData.filter(
    (p) => p.category === category.id && p.image
  ).map((p) => previews[p.image]);
  const pages = [null, shots[1], shots[0]];
  const isDesign = category.id === "design";

  return (
    <button
      type="button"
      className="folder"
      aria-haspopup="dialog"
      aria-expanded={open}
      onClick={onOpen}
    >
      <span className="folder__pages" aria-hidden="true">
        {pages.map((src, i) => (
          <span key={i} className={`folder__page folder__page--${i}`}>
            {isDesign
              ? DESIGN_PAGES[i]
              : src && <img src={src} alt="" loading="lazy" />}
          </span>
        ))}
      </span>
      <span className="folder__pocket">
        <span className="folder__tab" aria-hidden="true">
          {category.icons.map((item, i) => (
            <span key={i} className="folder__icon">
              {item.text || <Icon name={item.icon} className="folder__svg" />}
            </span>
          ))}
        </span>
        <span className="folder__front">
          <span className="folder__title">{category.label}</span>
          <span className="folder__count">
            {count} project{count === 1 ? "" : "s"}
          </span>
        </span>
      </span>
    </button>
  );
};

const FOCUSABLE = 'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';

/* The open folder's projects in a popup. It is a plain fixed overlay rather
   than <dialog>, because a dialog draws above everything, including the
   animated cursor, which would leave visitors with no pointer inside it. */
const ProjectsPopup = ({ category, onClose }) => {
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const projects = ProjectData.filter((p) => p.category === category.id);

  // stop the page behind from scrolling, focus Close, and hand focus back
  // to the folder that opened the popup when it closes
  useEffect(() => {
    const opener = document.activeElement;
    const html = document.documentElement;
    const overflow = html.style.overflow;
    html.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      html.style.overflow = overflow;
      opener?.focus?.();
    };
  }, []);

  // Esc closes; Tab stays inside the popup
  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      onClose();
      return;
    }
    if (e.key !== "Tab") return;
    const items = [...panelRef.current.querySelectorAll(FOCUSABLE)];
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return createPortal(
    <div
      className="projects-popup"
      onKeyDown={onKeyDown}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="projects-popup-title"
        className="projects-popup__panel"
      >
        <div className="projects-popup__head">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[2px] text-white/70">
              {projects.length} project{projects.length === 1 ? "" : "s"}
            </p>
            <h3
              id="projects-popup-title"
              className="text-[26px] font-black leading-tight md:text-[30px]"
            >
              {category.label}
            </h3>
            <p className="mt-1 text-[13.5px] text-[#bdbdbd]">{category.desc}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-10 w-10 shrink-0 place-items-center border-2 border-white text-white transition hover:bg-white hover:text-black"
          >
            <Icon name="close" className="h-5 w-5" />
          </button>
        </div>
        <div className="grid gap-x-10 gap-y-12 p-5 md:grid-cols-2 md:p-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>,
    document.body
  );
};

const Jsprojects = () => {
  const [openId, setOpenId] = useState(null);
  const current = CATEGORIES.find((c) => c.id === openId);

  return (
    <section id="projects" className="section">
      {/* w-full: the folders size themselves from this width, so it must not
          shrink to fit them inside the flex section */}
      <div className="mx-auto w-full max-w-[1040px]">
        <h2 className="heading">Projects</h2>

        <div role="group" aria-label="Project type" className="folders">
          {CATEGORIES.map((category) => (
            <Folder
              key={category.id}
              category={category}
              count={ProjectData.filter((p) => p.category === category.id).length}
              open={openId === category.id}
              onOpen={() => setOpenId(category.id)}
            />
          ))}
        </div>
      </div>

      {current && (
        <ProjectsPopup
          key={current.id}
          category={current}
          onClose={() => setOpenId(null)}
        />
      )}
    </section>
  );
};

export default Jsprojects;
