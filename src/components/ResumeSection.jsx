import React from "react";
import SectionHeader from "./SectionHeader";
import { useTheme } from "../contexts/ThemeContextDefinition";
import { resumeData } from "../data/resume";

const ResumeSection = () => {
  const { darkMode } = useTheme();
  const { workExperience, education } = resumeData;

  const TimelineItem = ({ title, subtitle, period, description }) => (
    <div className="relative pl-8 pb-12">
      <div className={`absolute left-0 top-1 h-full w-[2px] ${
        darkMode ? 'bg-gray-300' : 'bg-gray-700'
      }`}></div>
      <div className="absolute left-[-5px] top-1 h-3 w-3 rounded-full bg-[#FEC544]"></div>
      <div>
        <h3 className={`text-xl font-bold ${
          darkMode ? 'text-gray-800' : 'text-white'
        }`}>{title}</h3>
        <div className="flex items-center mb-2">
          <span className="font-medium text-[#FEC544]">{subtitle}</span>
          <span className={`mx-2 ${
            darkMode ? 'text-gray-400' : 'text-gray-400'
          }`}>|</span>
          <span className={`${
            darkMode ? 'text-gray-500' : 'text-gray-400'
          }`}>{period}</span>
        </div>
        <p className={`${
          darkMode ? 'text-gray-600' : 'text-gray-300'
        }`}>{description}</p>
      </div>
    </div>
  );

  return (
    <section 
      id="resume" 
      className={`py-20 transition-colors duration-300 ${
        darkMode
          ? 'bg-gradient-to-br from-gray-100 to-gray-200'
          : 'bg-gradient-to-br from-[#121B30] to-[#0F172A]'
      }`}
    >
      <div className="container mx-auto px-4">
        <SectionHeader text="My Resume" />
        
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h3 className={`text-2xl font-bold mb-6 border-b-2 border-[#FEC544] pb-2 inline-block ${
              darkMode ? 'text-gray-800' : 'text-white'
            }`}>
              Work Experience
            </h3>
            
            <div className="mt-6">
              {workExperience.map((job, index) => (
                <TimelineItem
                  key={index}
                  title={job.title}
                  subtitle={job.company}
                  period={job.period}
                  description={job.description}
                />
              ))}
            </div>
          </div>
          
          <div>
            <h3 className={`text-2xl font-bold mb-6 border-b-2 border-[#FEC544] pb-2 inline-block ${
              darkMode ? 'text-gray-800' : 'text-white'
            }`}>
              Education
            </h3>
            
            <div className="mt-6">
              {education.map((edu, index) => (
                <TimelineItem
                  key={index}
                  title={edu.degree}
                  subtitle={edu.institution}
                  period={edu.period}
                  description={edu.description}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;