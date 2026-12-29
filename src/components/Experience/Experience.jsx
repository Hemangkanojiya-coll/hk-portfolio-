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
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a8ff35] mb-2">
          ✳ Career Journey
        </p>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          WORK <span className="font-editorial font-semibold text-[#a8ff35]">Experience</span>
        </h2>
        <p className="text-neutral-400 mt-4 text-base sm:text-lg max-w-2xl mx-auto">
          Internship and projects that shaped my development and analytics journey
        </p>
      </Reveal>

      {/* Experience Card */}
      <Reveal delay={100} className="max-w-4xl mx-auto bg-[#1d1d1d]/95 backdrop-blur-md border border-[#2e2e2e] border-l-4 border-l-[#a8ff35] rounded-xl p-6 sm:p-8 shadow-lg space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-[#2e2e2e]">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              PHP Developer Intern
            </h3>
            <p className="text-[#a8ff35] font-semibold mt-0.5">
              Rainstream Technology
            </p>
          </div>
          <span className="inline-block w-fit text-xs sm:text-sm font-semibold text-[#0e0e0e] bg-[#a8ff35] px-3 py-1 rounded-md">
            29 Sep 2025 – 15 Dec 2025
          </span>
        </div>

        <ul className="space-y-3 text-neutral-300 text-sm sm:text-base leading-relaxed list-disc list-inside marker:text-[#a8ff35]">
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
            Built <span className="text-white font-medium">FitFlex</span> (Flutter, Dart, Firebase, RapidAPI), <span className="text-white font-medium">ParikshaSathi</span>, and interactive <span className="text-white font-medium">Power BI</span> dashboards (<span className="text-white font-medium">Gujarat AQI</span>, <span className="text-white font-medium">Flight Delay Analysis</span> &amp; <span className="text-white font-medium">Zudio Retail Analytics</span>).
          </li>
        </ul>

        <p className="text-neutral-400 text-sm sm:text-base pt-2 border-t border-[#2e2e2e]">
          Currently focused on <span className="text-[#a8ff35] font-semibold">Data Analytics &amp; Data Engineering</span> — eager to contribute SQL, Databricks, Power BI, Excel, and Python skills to build reliable pipelines and turn real-world data into actionable insights.
        </p>
      </Reveal>
    </section>
  );
}

export default Experience;
