import React, { useState, useEffect } from "react";
import { useTheme } from "../contexts/ThemeContextDefinition";
import { FaSun, FaMoon, FaDownload } from "react-icons/fa";
import { navItems } from "../data/nav";
import portfolioLogo from "../assets/portfolio_logo2.png";

const Navbar = () => {
  const { darkMode, toggleDarkMode } = useTheme();
  const [activeSection, setActiveSection] = useState("home");
  
  // Handle nav click with smooth scrolling
  const handleNavClick = (sectionId) => {
    setActiveSection(sectionId);
    
    // For smooth scroll experience
    const element = document.getElementById(sectionId);
    if (element) {
      // Use scrollIntoView with smooth behavior
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  // Function to handle scroll and determine which section is in view
  useEffect(() => {
    // Throttle function to limit how often the scroll handler runs
    const throttle = (callback, delay) => {
      let lastCall = 0;
      return function(...args) {
        const now = new Date().getTime();
        if (now - lastCall < delay) {
          return;
        }
        lastCall = now;
        return callback(...args);
      };
    };

    const handleScroll = throttle(() => {
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 100; // Offset to trigger slightly before reaching the section
      
      // Find the current section based on scroll position
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          if (navItems[i].id !== activeSection) {
            setActiveSection(navItems[i].id);
          }
          break;
        }
      }
    }, 100); // Only run at most once every 100ms
    
    // Add scroll event listener
    window.addEventListener('scroll', handleScroll);
    
    // Initial call to set active section on page load
    // Slight delay to ensure DOM is fully loaded
    setTimeout(handleScroll, 100);
    
    // Clean up event listener on component unmount
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [activeSection]); // Include activeSection as dependency

  return (
    <nav className={`fixed top-0 left-0 w-full shadow-lg z-50 transition-all duration-300 ${
      darkMode ? 'bg-white' : 'bg-gray-900'
    }`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">
        {/* Left: Logo */}
        <div className="h-12 flex items-center relative">
          <img 
            src={portfolioLogo} 
            alt="Portfolio Logo" 
            className="h-20 object-contain absolute top-1/2 transform -translate-y-1/2"
            style={{ maxWidth: '140px' }}
          />
        </div>
        {/* Middle: Nav Items */}
        <ul className="flex gap-8">
          {navItems.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`font-medium transition-all duration-300 px-2 py-1 rounded ${
                  activeSection === item.id
                    ? 'text-[#FEC544] text-lg scale-105'
                    : darkMode ? 'text-gray-900 hover:text-[#FEC544] text-base' : 'text-white hover:text-[#FEC544] text-base'
                }`}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
        {/* Right: Dark Mode Toggle and Download CV Button */}
        <div className="flex items-center gap-4">
          <button
            aria-label="Toggle dark mode"
            onClick={toggleDarkMode}
            className={`p-2 rounded-full transition ${
              darkMode ? 'bg-gray-100 hover:bg-gray-200' : 'bg-gray-800 hover:bg-gray-700'
            }`}
          >
            {darkMode ? (
              <FaMoon className="text-[#070E1B]" size={20} />
            ) : (
              <FaSun className="text-white" size={20} />
            )}
          </button>
          <a
            href="/pruthiraj_resume.pdf"
            download
            aria-label="Download CV"
            className="bg-[#FEC544] text-[#070E1B] font-semibold px-4 py-2 rounded-lg shadow hover:bg-yellow-400 transition-colors duration-200 flex items-center gap-2"
          >
            <span>Download CV</span>
            <FaDownload size={14} />
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
