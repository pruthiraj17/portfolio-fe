import React from "react";
import { useTheme } from "../contexts/ThemeContextDefinition";

const SectionHeader = ({ text }) => {
  const { darkMode } = useTheme();
  
  return (
    <div className="relative mb-12 text-center">
      <h2 className="text-3xl sm:text-4xl font-bold text-[#FEC544] z-10 relative">{text}</h2>
      <span 
        className={`absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 text-7xl sm:text-8xl font-extrabold opacity-20 pointer-events-none select-none z-0 ${
          darkMode ? 'text-gray-300' : 'text-gray-800'
        }`}
      >
        {text}
      </span>
      <div className="w-40 h-1.5 bg-gradient-to-r from-[#FEC544] to-transparent mx-auto mt-3 rounded-full"></div>
    </div>
  );
};

export default SectionHeader;