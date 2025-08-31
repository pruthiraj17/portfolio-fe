import React from "react";
import SectionHeader from "./SectionHeader";
import { useTheme } from "../contexts/ThemeContextDefinition";
import { FaDownload } from "react-icons/fa";
import { aboutData } from "../data/about";


const AboutSection = () => {
  const { darkMode } = useTheme();
  const { title, description, image, resumeLink, personalDetails } = aboutData;
  
  return (
    <section 
      id="about" 
      className={`py-20 transition-colors duration-300 ${
        darkMode 
          ? 'bg-gradient-to-br from-gray-100 to-white' 
          : 'bg-gradient-to-br from-[#070E1B] to-[#0A101E]'
      }`}
    >
      <div className="container mx-auto px-4">
        <SectionHeader text="About Me" />
        
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="relative">
            <div className="relative border-2 border-[#FEC544] rounded-lg overflow-hidden max-h-[600px]">
              <img 
                src={image}
                alt="Pruthiraj Lenka profile photo" 
                className="w-full h-full object-cover object-top" 
                style={{ maxHeight: '600px' }}
              />
            </div>
            <div className="absolute -bottom-5 -right-5 w-20 h-20 bg-[#FEC544] rounded"></div>
            <div className="absolute -top-5 -left-5 w-20 h-20 border-2 border-[#FEC544] rounded"></div>
          </div>
          
          <div>
            <h3 className={`text-2xl font-bold mb-4 ${
              darkMode ? 'text-gray-800' : 'text-white'
            }`}>
              {title}
            </h3>
            <p className={`mb-6 ${
              darkMode ? 'text-gray-700' : 'text-gray-300'
            }`}>
              {description}
            </p>
            
            <div className="flex flex-col space-y-3 mb-6">
              {personalDetails.map((detail, index) => (
                <div key={index} className="flex items-center">
                  <span className="text-[#FEC544] mr-2">•</span>
                  <span className={`font-medium ${
                    darkMode ? 'text-gray-800' : 'text-white'
                  }`}>{detail.label}:</span>
                  <span className={`ml-2 ${
                    darkMode ? 'text-gray-700' : 'text-gray-300'
                  }`}>{detail.value}</span>
                </div>
              ))}
            </div>
            
            <a
              href={resumeLink}
              download
              className="inline-flex items-center gap-2 bg-[#FEC544] text-[#060F1B] font-semibold px-6 py-3 rounded-lg shadow hover:bg-yellow-400 transition-colors duration-200"
            >
              <span>Download CV</span>
              <FaDownload size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;