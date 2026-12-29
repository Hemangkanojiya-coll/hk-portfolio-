// src/components/Skills/Skills.jsx
import React from "react";
import { SkillsInfo } from "../../constants";
import Reveal from "../Reveal";

const Skills = () => (
  <section
    id="skills"
    className="py-24 pb-24 px-[7vw] md:px-[7vw] lg:px-[14vw] font-sans bg-skills-gradient clip-path-custom"
  >
    {/* Section Title */}
    <Reveal className="text-center mb-12">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a8ff35] mb-2">
        ✳ My Skills
      </p>
      <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
        SKILLS &amp; <span className="font-editorial font-semibold text-[#a8ff35]">Expertise</span>
      </h2>
      <p className="text-neutral-400 mt-4 text-base sm:text-lg max-w-2xl mx-auto">
        Technical stack and analytics tools I use to turn raw data into insights and dashboards
      </p>
    </Reveal>

    {/* Skill Categories */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4 max-w-5xl mx-auto">
      {SkillsInfo.map((category, idx) => (
        <Reveal
          key={category.title}
          delay={idx * 90}
          className="relative bg-[#1d1d1d]/95 backdrop-blur-md p-6 sm:p-8 rounded-xl border border-[#2e2e2e] hover:border-[#a8ff35]/40 shadow-lg transition-all duration-300 overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#a8ff35] via-[#a8ff35]/40 to-transparent"></div>
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-6 text-center md:text-left">
            {category.title}
          </h3>

          {/* Skill Items */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full">
            {category.skills.map((skill) => {
              const content = (
                <div className="flex flex-col items-center justify-center text-center bg-[#252525] border border-[#323232] rounded-xl py-3 px-2 h-full hover:border-[#a8ff35]/60 hover:-translate-y-1 transition-all duration-200">
                  <img
                    src={skill.logo}
                    alt={`${skill.name} logo`}
                    loading="lazy"
                    decoding="async"
                    className="w-8 h-8 sm:w-9 sm:h-9 mb-2 object-contain pointer-events-none"
                  />
                  <span className="text-xs sm:text-sm text-neutral-200 font-medium leading-tight">
                    {skill.name}
                  </span>
                </div>
              );

              return skill.link ? (
                <a
                  key={skill.name}
                  href={skill.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-underline"
                >
                  {content}
                </a>
              ) : (
                <div key={skill.name}>{content}</div>
              );
            })}
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);

export default Skills;
