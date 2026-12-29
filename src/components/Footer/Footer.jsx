import React from "react";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  // Smooth scroll function
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="text-white py-10 px-[7vw] md:px-[7vw] lg:px-[14vw] border-t border-[#2a2a2a] bg-[#111111]">
      <div className="container mx-auto text-center">
        {/* Name / Logo */}
        <h2 className="text-xl font-bold tracking-wide">
          <span className="text-[#a8ff35]">✳</span> Hemang Kanojiya
        </h2>

        {/* Navigation Links - Responsive */}
        <nav className="flex flex-wrap justify-center space-x-4 sm:space-x-6 mt-4">
          {[
            { name: "About", id: "about" },
            { name: "Skills", id: "skills" },
            { name: "Experience", id: "experience" },
            { name: "Projects", id: "work" },
            { name: "Education", id: "education" },
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => handleScroll(item.id)}
              className="text-neutral-400 hover:text-[#a8ff35] text-sm sm:text-base my-1 transition-colors"
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Social Media Icons - Responsive */}
        <div className="flex flex-wrap justify-center space-x-4 mt-6">
          {[
            { icon: <FaFacebook />, link: "https://www.facebook.com/share/16h3XAzzwZ/", label: "Facebook" },
            { icon: <FaTwitter />, link: "", label: "Twitter" },
            { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/hemang-k-a1a07a2a1/", label: "LinkedIn" },
            { icon: <FaInstagram />, link: "https://www.instagram.com/hemangkanojiya?igsh=YmQyajRuNHc1OXA1", label: "Instagram" },
            { icon: <FaYoutube />, link: "", label: "YouTube" },
          ]
            .filter((item) => item.link)
            .map((item, index) => (
              <a
                key={index}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="text-xl text-neutral-400 hover:text-[#a8ff35] transition-all transform hover:scale-110"
              >
                {item.icon}
              </a>
            ))}
        </div>

        {/* Copyright Text */}
        <p className="text-sm text-gray-400 mt-6">
          © 2026 Hemang Kanojiya. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
