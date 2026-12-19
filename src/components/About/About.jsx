import React from 'react';
import ReactTypingEffect from 'react-typing-effect';
import Tilt from 'react-parallax-tilt';
import profileImage from '../../assets/profile.jpeg';

const About = () => {
  return (
    <section
      id="about"
      className="py-8 px-[7vw] md:px-[7vw] lg:px-[14vw] font-sans mt-12 md:mt-20 lg:mt-24"
    >
      <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-10">
        {/* Left Side */}
        <div className="md:w-3/5 text-center md:text-left mt-4 md:mt-0 animate-fade-up">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900 border border-zinc-700 text-zinc-200 text-xs sm:text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Open to Data Analyst Opportunities
          </div>
          {/* Greeting */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-zinc-400 mb-1 leading-tight">
            Hi, I am
          </h1>
          {/* Name */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-3 leading-[1.2] pb-2 bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
            Hemang Kanojiya
          </h2>
          {/* Skills Heading with Typing Effect */}
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-zinc-300 leading-normal">
            <span className="text-zinc-400">I am a </span>
            <ReactTypingEffect
              text={[
                'Data Analyst',
                'SQL & Python Analyst',
                'BI & Dashboard Builder',
                'Data Visualizer',
              ]}
              speed={100}
              eraseSpeed={50}
              typingDelay={500}
              eraseDelay={2000}
              cursorRenderer={(cursor) => (
                <span className="text-white">{cursor}</span>
              )}
            />
          </h3>
          {/* About Me Paragraph */}
          <p className="text-base sm:text-lg text-zinc-400 mb-8 mt-5 leading-relaxed max-w-xl mx-auto md:mx-0">
            I am a detail-oriented Data Analyst passionate about turning raw
            data into clear, actionable insights. With hands-on skills in Power
            BI, Excel, Databricks, Python, SQL, MySQL, and PostgreSQL, I build
            interactive dashboards and reports that support smart business
            decisions.
          </p>
          {/* CTA Button */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <a
              href="#work"
              className="inline-block bg-white text-zinc-950 hover:bg-zinc-200 py-3 px-8 rounded-full text-base sm:text-lg font-bold transition duration-300 transform hover:scale-105 shadow-lg shadow-white/10"
            >
              View Projects
            </a>
          </div>
          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 mt-10 max-w-md mx-auto md:mx-0">
            <div className="bg-[#111114] border border-zinc-800 rounded-xl p-3 text-center md:text-left">
              <p className="text-lg sm:text-xl font-bold text-white">921K+</p>
              <p className="text-[11px] sm:text-xs text-zinc-400">Flights Analyzed</p>
            </div>
            <div className="bg-[#111114] border border-zinc-800 rounded-xl p-3 text-center md:text-left">
              <p className="text-lg sm:text-xl font-bold text-white">927</p>
              <p className="text-[11px] sm:text-xs text-zinc-400">Stores Mapped</p>
            </div>
            <div className="bg-[#111114] border border-zinc-800 rounded-xl p-3 text-center md:text-left">
              <p className="text-lg sm:text-xl font-bold text-white">B.Sc IT</p>
              <p className="text-[11px] sm:text-xs text-zinc-400">2022 – 2025</p>
            </div>
          </div>
        </div>
        {/* Right Side */}
        <div className="md:w-2/5 flex justify-center md:justify-end animate-fade-up-delay">
          <div className="p-2 rounded-full bg-gradient-to-tr from-zinc-500/40 via-zinc-700/20 to-transparent animate-float">
            <Tilt
              className="w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 border-2 border-zinc-400/60 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.08)]"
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
