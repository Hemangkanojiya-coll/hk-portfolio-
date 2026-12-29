import React from "react";
import { projects } from "../../constants";
import Reveal from "../Reveal";
import "./Work.css";

const Work = () => {
  return (
    <section
      id="work"
      className="py-24 pb-24 px-[7vw] md:px-[6vw] lg:px-[10vw] font-sans relative"
    >
      {/* Section Title */}
      <Reveal className="text-center mb-14">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a8ff35] mb-2">
          ✳ Projects Features
        </p>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          FEATURED <span className="font-editorial font-semibold text-[#a8ff35]">Projects</span>
        </h2>
        <p className="text-neutral-400 mt-4 text-base sm:text-lg max-w-2xl mx-auto">
          Interactive Power BI dashboards, analytics case studies, and applications I have built
        </p>
      </Reveal>

      {/* Projects Grid */}
      <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {projects.map((project, idx) => (
          <Reveal
            key={project.id}
            delay={idx * 80}
            className="group flex flex-col border border-[#2e2e2e] bg-[#1d1d1d]/95 backdrop-blur-md rounded-xl shadow-lg overflow-hidden hover:border-[#a8ff35]/50 hover:shadow-[0_12px_32px_rgba(168,255,53,0.08)] hover:-translate-y-1.5 transition-all duration-300"
          >
            <div className="relative overflow-hidden aspect-[16/10] bg-[#141414]">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1d1d1d]/70 via-transparent to-transparent pointer-events-none"></div>
            </div>
            <div className="flex flex-col flex-1 p-6">
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#a8ff35] transition-colors">
                {project.title}
              </h3>
              <p className="text-neutral-400 text-sm mb-4 leading-relaxed">
                {project.description}
              </p>
              <div className="mb-5 flex flex-wrap gap-2">
                {project.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-block bg-[#252525] border border-[#343434] text-xs font-semibold text-[#a8ff35] rounded-full px-3 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Button */}
              {project.github && (
                <div className="mt-auto pt-3 pb-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="view-code-btn"
                  >
                    View Code
                  </a>
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Work;
