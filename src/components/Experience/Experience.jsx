import React from "react";
import Reveal from "../Reveal";

function Experience() {
  return (
    <section
      id="experience"
      className="text-white py-24 px-[7vw] md:px-[7vw] lg:px-[14vw] font-sans bg-skills-gradient clip-path-custom-2"
    >
      {/* Section Heading */}
      <Reveal className="text-center mb-14">
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-wide">EXPERIENCE</h2>
        <div className="w-24 h-1 bg-gradient-to-r from-white via-zinc-400 to-zinc-700 mx-auto mt-3 rounded-full"></div>
        <p className="text-zinc-400 mt-4 text-base sm:text-lg max-w-2xl mx-auto">
          Internship and projects that shaped my development and analytics journey
        </p>
      </Reveal>

      {/* Experience Card */}
      <Reveal delay={100} className="max-w-4xl mx-auto bg-[#111114]/90 backdrop-blur-md border border-zinc-800 border-l-4 border-l-white rounded-2xl p-6 sm:p-8 shadow-lg space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-zinc-800">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              PHP Developer Intern
            </h3>
            <p className="text-zinc-300 font-semibold mt-0.5">
              Rainstream Technology
            </p>
          </div>
          <span className="inline-block w-fit text-xs sm:text-sm font-medium text-zinc-200 bg-zinc-800/80 border border-zinc-700 px-3 py-1 rounded-full">
            29 Sep 2025 – 15 Dec 2025
          </span>
        </div>

        <ul className="space-y-3 text-zinc-300 text-sm sm:text-base leading-relaxed list-disc list-inside marker:text-zinc-400">
          <li>
            Worked on a large-scale <span className="text-white font-medium">Office Management System</span> (core PHP &amp; MySQL) and a <span className="text-white font-medium">Job Platform</span> (Laravel) during the internship.
          </li>
          <li>
            Designed and implemented <span className="text-white font-medium">RESTful APIs</span>, prepared statements for database operations, CRUD modules, and role-based access control.
          </li>
          <li>
            Collaborated with team members to debug issues, optimize queries, and improve application performance for production-level features.
          </li>
          <li>
            Built <span className="text-white font-medium">FitFlex</span> (Flutter, Dart, Firebase, RapidAPI) and interactive <span className="text-white font-medium">Power BI</span> dashboards (<span className="text-white font-medium">Flight Delay Analysis</span> &amp; <span className="text-white font-medium">Zudio Retail Analytics</span>).
          </li>
        </ul>

        <p className="text-zinc-400 text-sm sm:text-base pt-2 border-t border-zinc-800/80">
          Currently focused on <span className="text-white font-semibold">Data Analytics</span> — eager to contribute SQL, Power BI, Excel, and Python skills to turn real-world data into actionable insights.
        </p>
      </Reveal>
    </section>
  );
}

export default Experience;
