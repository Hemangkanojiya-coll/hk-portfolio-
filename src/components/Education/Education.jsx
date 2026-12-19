import React from "react";
import { education } from "../../constants";
import Reveal from "../Reveal";

const Education = () => {
  return (
    <section
      id="education"
      className="py-16 sm:py-24 px-6 sm:px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-3"
    >
      {/* Title */}
      <Reveal className="text-center mb-12 sm:mb-16">
        <h2 className="text-3xl sm:text-4xl font-bold text-white">EDUCATION</h2>
        <div className="w-24 h-1 bg-gradient-to-r from-white via-zinc-400 to-zinc-700 mx-auto mt-3 sm:mt-4 rounded-full"></div>
        <p className="text-zinc-400 mt-3 sm:mt-4 text-base sm:text-lg px-4 sm:px-0">
          My education has helped me grow and shaped my knowledge in tech.
        </p>
      </Reveal>

      {/* Timeline Container */}
      <div className="relative max-w-6xl mx-auto">
        {/* Timeline Line - Mobile: left side, Desktop: center */}
        <div className="absolute left-6 sm:left-1/2 w-0.5 bg-zinc-700 h-full"></div>

        {education.map((edu, index) => {
          const isEven = index % 2 === 0;
          
          return (
            <div
              key={edu.id}
              className="relative mb-12 sm:mb-16"
            >
              {/* Timeline Dot */}
              <div className="absolute left-6 sm:left-1/2 transform -translate-x-1/2 z-10">
                <div className="bg-zinc-800 border-4 border-white w-10 h-10 sm:w-14 sm:h-14 rounded-full overflow-hidden flex items-center justify-center">
                  <img
                    src={edu.img}
                    alt={edu.school}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Content Card - Mobile: full width with left margin, Desktop: alternating */}
              <Reveal
                delay={index * 100}
                className={`ml-14 sm:ml-0 w-[calc(100%-3.5rem)] sm:w-[45%] p-4 sm:p-6 rounded-2xl border border-zinc-800 bg-[#111114]/90 backdrop-blur-md shadow-lg ${
                  isEven
                    ? "sm:mr-auto"
                    : "sm:ml-auto"
                } transition-all duration-300 hover:scale-[1.02] hover:border-zinc-500`}
              >
                {/* Mobile: Vertical Layout, Desktop: Horizontal Layout */}
                <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">
                  {/* Institution Logo */}
                  <div className="w-16 h-12 bg-white rounded-md overflow-hidden flex-shrink-0 mx-auto sm:mx-0">
                    <img
                      src={edu.img}
                      alt={`${edu.school} logo`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Education Details */}
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="text-lg font-bold text-white leading-tight">
                      {edu.degree}
                    </h3>
                    <h4 className="text-sm text-gray-300 mt-1">{edu.school}</h4>
                    <p className="text-xs text-gray-400 mt-2">{edu.date}</p>
                    
                    <div className="mt-3 p-2 bg-zinc-800/70 rounded-lg">
                      <p className="text-zinc-300 font-semibold">
                        Grade: <span className="text-white">{edu.grade}</span>
                      </p>
                    </div>
                    
                    <p className="mt-3 text-gray-300 text-sm leading-relaxed">
                      {edu.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Education;