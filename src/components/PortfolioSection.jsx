import React, { useState } from "react";
import SectionHeader from "./SectionHeader";
import { useTheme } from "../contexts/ThemeContextDefinition";
import { FaEye, FaGithub } from "react-icons/fa";
import { portfolioData } from "../data/portfolio";

const PortfolioSection = () => {
  const { darkMode } = useTheme();
  const [activeFilter, setActiveFilter] = useState("all");
  const { filters, projects } = portfolioData;

  const filteredProjects = activeFilter === "all" 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section 
      id="portfolio" 
      className={`py-20 transition-colors duration-300 ${
        darkMode
          ? 'bg-gradient-to-br from-white to-gray-100'
          : 'bg-gradient-to-br from-[#070E1B] to-[#0A101E]'
      }`}
    >
      <div className="container mx-auto px-4">
        <SectionHeader text="My Portfolio" />
        
        <div className="flex justify-center flex-wrap gap-4 mb-8">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-4 py-2 rounded-full transition-colors duration-300 ${
                activeFilter === filter.id
                  ? "bg-[#FEC544] text-white"
                  : darkMode 
                    ? "bg-gray-100 text-gray-800 hover:bg-gray-200"
                    : "bg-gray-800 text-gray-200 hover:bg-gray-700"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div 
              key={project.id}
              className={`rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 ${
                darkMode 
                ? 'bg-gray-50 border border-gray-200' 
                : 'bg-gray-800 border border-gray-700'
              }`}
            >
              <div className="relative group overflow-hidden" style={{ height: '200px' }}>
                <img 
                  src={project.image || "/placeholder.jpg"} 
                  alt={`Screenshot of ${project.title} project`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex space-x-3">
                    <a 
                      href={project.link} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white rounded-full p-2 hover:bg-[#FEC544] transition-colors duration-300"
                      aria-label="View project"
                    >
                      <FaEye className="w-5 h-5 text-[#111828]" />
                    </a>
                    <a 
                      href={project.github} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white rounded-full p-2 hover:bg-[#FEC544] transition-colors duration-300"
                      aria-label="View source code"
                    >
                      <FaGithub className="w-5 h-5 text-[#111828]" />
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="p-5">
                <h3 className={`text-xl font-bold mb-2 ${
                  darkMode ? 'text-gray-800' : 'text-white'
                }`}>{project.title}</h3>
                <p className={`mb-3 ${
                  darkMode ? 'text-gray-600' : 'text-gray-300'
                }`}>{project.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-white bg-[#FEC544] px-3 py-1 rounded-full">
                    {filters.find(f => f.id === project.category)?.label || project.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;