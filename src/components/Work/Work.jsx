import React from "react";
import { projects } from "../../constants";
import Reveal from "../Reveal";
import "./Work.css";

const Work = () => {
  return (
    <section
      id="work"
      className="py-24 pb-24 px-[7vw] md:px-[7vw] lg:px-[14vw] font-sans relative"
    >
      {/* Section Title */}
      <Reveal className="text-center mb-14">
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-wide">PROJECTS</h2>
        <div className="w-24 h-1 bg-gradient-to-r from-white via-zinc-400 to-zinc-700 mx-auto mt-3 rounded-full"></div>
        <p className="text-zinc-400 mt-4 text-base sm:text-lg max-w-2xl mx-auto">
          Interactive Power BI dashboards, analytics case studies, and applications I have built
        </p>
      </Reveal>

      {/* Projects Grid */}
      <div className="grid gap-8 grid-cols-1 md:grid-cols-2 max-w-5xl mx-auto">
        {projects.map((project, idx) => (
          <Reveal
            key={project.id}
            delay={idx * 100}
            className="group flex flex-col border border-zinc-800 bg-[#111114]/90 backdrop-blur-md rounded-2xl shadow-lg overflow-hidden hover:border-zinc-500 hover:shadow-[0_12px_32px_rgba(255,255,255,0.06)] hover:-translate-y-1.5 transition-all duration-300"
          >
            <div className="relative overflow-hidden aspect-[16/10] bg-[#09090b]">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111114]/70 via-transparent to-transparent pointer-events-none"></div>
            </div>
            <div className="flex flex-col flex-1 p-6">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-zinc-200 transition-colors">
                {project.title}
              </h3>
              <p className="text-zinc-400 text-sm sm:text-base mb-4 leading-relaxed">
                {project.description}
              </p>
              <div className="mb-5 flex flex-wrap gap-2">
                {project.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-block bg-zinc-800/80 border border-zinc-700 text-xs font-semibold text-zinc-200 rounded-full px-3 py-1"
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
