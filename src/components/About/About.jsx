import React from 'react';
import ReactTypingEffect from 'react-typing-effect';
import Tilt from 'react-parallax-tilt';
import profileImage from '../../assets/profile.jpeg';

const About = () => {
  return (
    <section
      id="about"
      className="relative py-8 px-[7vw] md:px-[7vw] lg:px-[14vw] font-sans mt-12 md:mt-20 lg:mt-24 overflow-hidden"
    >
      {/* Subtle decorative lime asterisk (Sift style) */}
      <span
        aria-hidden="true"
        className="hidden lg:block absolute -right-12 bottom-6 text-[#a8ff35]/15 text-[220px] leading-none font-light select-none pointer-events-none"
      >
        ✳
      </span>

      <div className="relative z-10 flex flex-col-reverse md:flex-row justify-between items-center gap-10">
        {/* Left Side */}
        <div className="md:w-3/5 text-center md:text-left mt-4 md:mt-0 animate-fade-up">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1d1d1d] border border-[#2e2e2e] text-neutral-200 text-xs sm:text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-[#a8ff35] animate-pulse"></span>
            Open to Data Analyst &amp; Data Engineer Roles
          </div>
          {/* Greeting */}
          <h1 className="text-xl sm:text-2xl font-medium text-neutral-300 mb-2 leading-tight">
            Hi, I&apos;m <span className="text-white font-semibold">Hemang Kanojiya</span>
          </h1>
          {/* Editorial Headline (Sans + Italic Serif pairing) */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-3 leading-[1.15] pb-1 text-white tracking-tight">
            DATA ANALYST
            <span className="block font-editorial font-semibold text-[#a8ff35] mt-1 tracking-normal pb-1">
              &amp; Data Engineer
            </span>
          </h2>
          {/* Typing Effect Subtitle */}
          <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-4 text-neutral-300 leading-normal">
            <span className="text-neutral-400">Focused on </span>
            <ReactTypingEffect
              text={[
                'Power BI & DAX',
                'SQL & Python Pipelines',
                'Databricks & ETL',
                'Actionable Insights',
              ]}
              speed={100}
              eraseSpeed={50}
              typingDelay={500}
              eraseDelay={2000}
              cursorRenderer={(cursor) => (
                <span className="text-[#a8ff35]">{cursor}</span>
              )}
            />
          </h3>
          {/* About Me Paragraph */}
          <p className="text-base sm:text-lg text-neutral-400 mb-8 mt-4 leading-relaxed max-w-xl mx-auto md:mx-0">
            I build reliable data pipelines and turn raw data into clear,
            actionable insights using Power BI, Excel, Databricks, Python, SQL,
            MySQL, and PostgreSQL — delivering clean workflows and interactive
            dashboards that support smart business decisions.
          </p>
          {/* CTA Button */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <a
              href="#work"
              className="inline-block bg-[#a8ff35] text-[#0e0e0e] hover:bg-[#bcff61] py-3 px-8 rounded-md text-sm sm:text-base font-extrabold uppercase tracking-wider transition duration-200 transform hover:-translate-y-0.5 shadow-[0_8px_24px_rgba(168,255,53,0.2)]"
            >
              View Projects
            </a>
          </div>
          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 mt-10 max-w-md mx-auto md:mx-0">
            <div className="bg-[#1d1d1d] border border-[#2e2e2e] hover:border-[#a8ff35]/40 transition-colors rounded-lg p-3.5 text-center md:text-left">
              <p className="text-lg sm:text-xl font-bold text-white">921K+</p>
              <p className="text-[11px] sm:text-xs text-neutral-400">Flights Analyzed</p>
            </div>
            <div className="bg-[#1d1d1d] border border-[#2e2e2e] hover:border-[#a8ff35]/40 transition-colors rounded-lg p-3.5 text-center md:text-left">
              <p className="text-lg sm:text-xl font-bold text-white">34</p>
              <p className="text-[11px] sm:text-xs text-neutral-400">Gujarat Districts</p>
            </div>
            <div className="bg-[#1d1d1d] border border-[#2e2e2e] hover:border-[#a8ff35]/40 transition-colors rounded-lg p-3.5 text-center md:text-left">
              <p className="text-lg sm:text-xl font-bold text-white">927</p>
              <p className="text-[11px] sm:text-xs text-neutral-400">Stores Mapped</p>
            </div>
          </div>
        </div>
        {/* Right Side */}
        <div className="md:w-2/5 flex justify-center md:justify-end animate-fade-up-delay">
          <div className="p-2.5 rounded-full border border-[#a8ff35]/40 bg-[#1d1d1d]/50 animate-float">
            <Tilt
              className="w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 border-2 border-[#a8ff35]/70 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(168,255,53,0.12)]"
              tiltMaxAngleX={15}
              tiltMaxAngleY={15}
              perspective={1000}
              scale={1.03}
              transitionSpeed={1000}
              gyroscope={true}
            >
              <img
                src={profileImage}
                alt="Hemang Kanojiya"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full rounded-full object-cover"
              />
            </Tilt>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
