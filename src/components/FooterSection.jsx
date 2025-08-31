import React from "react";
import { useTheme } from "../contexts/ThemeContextDefinition";

const FooterSection = () => {
  const { darkMode } = useTheme();
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className={`py-8 transition-colors duration-300 ${
      darkMode
        ? 'bg-gray-800 text-white'
        : 'bg-gray-900 text-white'
    }`}>
      <div className="container mx-auto px-4 text-center">
        <p className="mb-4">
          &copy; {currentYear} <span className="font-semibold text-[#FEC544]">Pruthiraj Lenka</span>. All Rights Reserved.
        </p>
        <p className="text-gray-400 text-sm">
          Designed with <span className="text-red-500">❤</span> using React and Tailwind CSS
        </p>
      </div>
    </footer>
  );
};

export default FooterSection;