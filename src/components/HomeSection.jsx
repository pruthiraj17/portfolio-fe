import React, { useState, useEffect } from "react";
import { useTheme } from "../contexts/ThemeContextDefinition";
import { FaGithub, FaLinkedinIn, FaTwitter,FaInstagram } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { homeData } from "../data/home";
import LightRays from './LightRays';


const HomeSection = () => {
  const { darkMode } = useTheme();
  const { name, roles, description, socialLinks, profileImage } = homeData;
  
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);
  const isDarkMode = darkMode;

  useEffect(() => {    
    // Function to handle typing and deleting animation
    const handleTyping = () => {
      // Get current role text
      const fullText = roles[currentRoleIndex];
      
      // If deleting
      if (isDeleting) {
        // Remove one character from end
        setDisplayText(prevText => prevText.substring(0, prevText.length - 1));
        setTypingSpeed(60); // Faster when deleting
        
        // When deletion complete, move to next role
        if (displayText === '') {
          setIsDeleting(false);
          setCurrentRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
          setTypingSpeed(150); // Normal typing speed
        }
      } 
      // If typing
      else {
        // Add one character to end
        setDisplayText(prevText => fullText.substring(0, prevText.length + 1));
        
        // When typing complete, wait then start deleting
        if (displayText === fullText) {
          setTypingSpeed(1500); // Pause at full text
          setTimeout(() => {
            setIsDeleting(true);
            setTypingSpeed(60);
          }, 1500);
        }
      }
    };
    
    // Set up the interval for typing animation
    const typingInterval = setTimeout(handleTyping, typingSpeed);
    
    // Clean up
    return () => clearTimeout(typingInterval);
  }, [currentRoleIndex, displayText, isDeleting, roles, typingSpeed]);

  // Function to render social icons
  const getSocialIcon = (iconName) => {
    switch (iconName) {
      case "FaGithub":
        return <FaGithub className="w-7 h-7" />;
      case "FaLinkedinIn":
        return <FaLinkedinIn className="w-7 h-7" />;
      case "FaTwitter":
        return <FaTwitter className="w-7 h-7" />;
      case "FaInstagram":
        return <FaInstagram className="w-7 h-7" />;
      case "SiLeetcode":
        return <SiLeetcode className="w-7 h-7" />;
      default:
        return null;
    }
  };

  return (
    <section 
      id="home" 
      className={`flex flex-col items-center justify-center min-h-screen text-center py-20 transition-colors duration-300 relative overflow-hidden ${
        isDarkMode 
        ? 'bg-gradient-to-br from-gray-100 to-white' 
        : 'bg-gradient-to-br from-[#070E1B] to-[#0A101E]'
      }`}>
      <div className="absolute inset-0 z-0">
        <LightRays
          raysOrigin={isDarkMode ? "top-center" : "bottom-center"}
          raysColor={isDarkMode ? "#2F65CB" : "#ffffff"}
          raysSpeed={1}
          lightSpread={1}
          rayLength={3}
          followMouse={true}
          mouseInfluence={0.3}
          noiseAmount={0.05}
          distortion={0.05}
          fadeDistance={0.9}
          saturation={2}
          pulsating={true}
          className="w-full h-full"
        />
      </div>
      <div className="container mx-auto px-4 flex flex-col items-center relative z-10">
        <div className="flex justify-center w-full mb-6">
          <div className="w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full border-4 border-white dark:border-gray-300 shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-105 hover:border-[#FEC544]">
            <img 
              src={profileImage} 
              alt="Pruthiraj Lenka profile photo" 
              className="w-full h-full object-cover object-top" 
            />
          </div>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-5">
          <span className={`transition-colors duration-300 ${
          isDarkMode 
          ? 'text-gray-700' 
          : 'text-gray-200'
        }`}>Hey, I am </span>
          <span className="text-[#FEC544]">{name}</span>
        </h1>
        <div className="border border-[#FEC544] rounded-lg px-6 py-2 mb-7 inline-block text-lg md:text-xl transition-colors duration-300">
          <div className="relative h-8 flex items-center">
            <span className="inline-block transition-all duration-300 ease-in-out text-[#FEC544]">
              {displayText}
            </span>
            <span className="h-6 w-[2px] ml-0.5 inline-block animate-blink bg-[#FEC544]"></span>
          </div>
        </div>
        <p className={`mb-2 max-w-lg mx-auto transition-colors duration-300 ${
          isDarkMode 
          ? 'text-gray-700' 
          : 'text-gray-200'
        }`}>{description}</p>
        
        <div className="flex gap-6 justify-center mt-4">
          {socialLinks.map((link, index) => (
            <a 
              key={index}
              href={link.url} 
              target="_blank" 
              rel="noopener noreferrer" 
              className={`hover:text-[#FEC544] transition-colors duration-300 ${
                isDarkMode 
                ? 'text-gray-700' 
                : 'text-white'
              }`}
              aria-label={link.ariaLabel}
            >
              {getSocialIcon(link.icon)}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeSection;