import React, { useRef, useState } from "react";
import data from "../Data/Education.json";

const TABS = [
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "internship", label: "Internship" },
  { id: "awards", label: "Awards" },
];

const row =
  "grid gap-1.5 border-b border-black py-[18px] first:pt-0 last:border-b-0 last:pb-0 md:grid-cols-[1fr_1.3fr] md:gap-6";

const Education = () => {
  const [tab, setTab] = useState("education");
  const refs = useRef({});

  // left / right arrow keys move between tabs
  const onKeyDown = (e, i) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    const next = TABS[(i + d + TABS.length) % TABS.length].id;
    setTab(next);
    refs.current[next]?.focus();
  };

  return (
    <section id="education" className="section">
      {/* centred on phones, left-aligned from tablet up */}
      <div className="mx-auto w-full max-w-[1040px] max-md:text-center">
        <h2 className="heading">Education</h2>
        <div role="tablist" aria-label="Education and more" className="mb-[26px] flex flex-wrap gap-2.5 max-md:justify-center">
          {TABS.map(({ id, label }, i) => (
            <button
              key={id}
              ref={(el) => (refs.current[id] = el)}
              role="tab"
              id={`t-${id}`}
              aria-selected={tab === id}
              aria-controls={`p-${id}`}
              tabIndex={tab === id ? 0 : -1}
              onClick={() => setTab(id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`border border-black px-4 py-[9px] text-[14px] font-semibold leading-none transition md:px-6 md:text-[15px] lg:px-9 ${
                tab === id ? "bg-black text-white" : "bg-white text-black hover:bg-[#f0f0f0]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div role="tabpanel" id={`p-${tab}`} aria-labelledby={`t-${tab}`} key={tab} className="animate-rise-fast">
          {/* degrees and courses share one layout */}
          {(tab === "education" || tab === "certifications") &&
            data[tab].map((item) => (
              <div key={item.id} className={row}>
                <h5 className="text-[17px] font-medium leading-snug">
                  {item.coursename} - {item.courseyear}
                </h5>
                <div>
                  <h5 className="text-[17px] font-medium leading-snug">{item.institute}</h5>
                  <small className="mt-1 block text-[12.5px] font-medium">
                    {item.grade}
                    {item.link && (
                      <>
                        {" · "}
                        <a href={item.link} target="_blank" rel="noreferrer" className="underline">
                          Projects
                        </a>
                      </>
                    )}
                  </small>
                </div>
              </div>
            ))}

          {tab === "internship" &&
            data.internship.map((item) => (
              <div key={item.id} className={row}>
                <h5 className="text-[17px] font-medium leading-snug">{item.year}</h5>
                <div>
                  <h5 className="text-[17px] font-medium leading-snug">{item.company}</h5>
                  <small className="mt-1 block text-[12.5px] font-medium">{item.project}</small>
                  <ul className="dash-list mt-1.5 text-[13.5px]">
                    {item.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}

          {tab === "skills" &&
            data.skills.map((s) => (
              <div key={s.group} className="grid gap-1.5 border-b border-black py-3.5 first:pt-0 last:border-b-0 last:pb-0 md:grid-cols-[1fr_1.3fr] md:gap-6">
                <h5 className="text-base font-medium">{s.group}</h5>
                <div className="flex flex-wrap gap-1.5 max-md:justify-center">
                  {s.items.map((it) => (
                    <span key={it} className="border border-black px-2.5 py-[3px] text-[12.5px] font-medium">
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            ))}

          {tab === "awards" &&
            data.awards.map((a) => (
              <div key={a.id} className={row}>
                <h5 className="text-[17px] font-medium leading-snug">{a.date}</h5>
                <div>
                  <h5 className="text-[17px] font-medium leading-snug">{a.title}</h5>
                  <small className="mt-1 block text-[12.5px] font-medium">{a.desc}</small>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
