import React from "react";
import SectionHeader from "./SectionHeader";
import { useTheme } from "../contexts/ThemeContextDefinition";
import { skillsData } from "../data/skills";
import {
    FaHtml5,
    FaCss3Alt,
    FaJs,
    FaReact,
    FaNodeJs,
    FaDatabase,
    FaJava,
    FaAndroid,
    FaGit,
    FaRegPaperPlane
} from "react-icons/fa";
import {
    SiTailwindcss,
    SiTypescript,
    SiExpress,
    SiMongodb,
    SiGithubcopilot,
    SiPostman
} from "react-icons/si";

const SkillsSection = () => {
    const { darkMode } = useTheme();

    // Function to render skill icon using React Icons
    const renderSkillIcon = (iconName) => {
        const iconStyle = "w-4 h-4 text-[#080F1C]"; // Style for icons

        const getIcon = (iconName) => {
            switch (iconName) {
                case "html5":
                    return <FaHtml5 className={iconStyle} />;
                case "css3":
                    return <FaCss3Alt className={iconStyle} />;
                case "js":
                    return <FaJs className={iconStyle} />;
                case "react":
                    return <FaReact className={iconStyle} />;
                case "tailwind":
                    return <SiTailwindcss className={iconStyle} />;
                case "typescript":
                    return <SiTypescript className={iconStyle} />;
                case "nodejs":
                    return <FaNodeJs className={iconStyle} />;
                case "express":
                    return <SiExpress className={iconStyle} />;
                case "mongodb":
                    return <SiMongodb className={iconStyle} />;
                case "sql":
                    return <FaDatabase className={iconStyle} />;
                case "android":
                    return <FaAndroid className={iconStyle} />;
                case "java":
                    return <FaJava className={iconStyle} />;
                case "git":
                    return <FaGit className={iconStyle} />;
                case "reactnativepaper":
                    return <FaRegPaperPlane className={iconStyle} />;
                case "githubcopilot":
                    return <SiGithubcopilot className={iconStyle} />;
                case "postman":
                    return <SiPostman className={iconStyle} />;
                default:
                    return iconName.charAt(0).toUpperCase();
            }
        };

        return (
            <div className="w-8 h-8 rounded-full bg-[#FEC544] flex items-center justify-center text-white">
                {getIcon(iconName)}
            </div>
        );
    };

    return (
        <section
            id="skills"
            className={`py-20 transition-colors duration-300 ${darkMode
                    ? 'bg-gradient-to-br from-white to-gray-100'
                    : 'bg-gradient-to-br from-[#0A101E] to-[#121B30]'
                }`}
        >
            <div className="container mx-auto px-4">
                <SectionHeader text="My Skills" />

                <div className="grid md:grid-cols-2 gap-10">
                    {skillsData.map((category, index) => (
                        <div
                            key={index}
                            className={`p-6 rounded-lg shadow-md ${darkMode
                                    ? 'bg-gray-50 border border-gray-200'
                                    : 'bg-gray-800 border border-gray-700'
                                }`}
                        >
                            <h3 className={`text-xl font-bold mb-4 ${darkMode ? 'text-gray-800' : 'text-white'
                                }`}>{category.title}</h3>

                            <div className="space-y-4">
                                {category.skills.map((skill, skillIndex) => (
                                    <div key={skillIndex} className="flex items-center mb-2">
                                        {renderSkillIcon(skill.icon)}
                                        <div className="ml-3 flex-1">
                                            <div className="flex justify-between mb-1">
                                                <span className={`text-sm font-medium ${darkMode ? 'text-gray-700' : 'text-gray-300'
                                                    }`}>{skill.name}</span>
                                                <span className="text-sm font-medium text-[#FEC544]">{skill.percentage}%</span>
                                            </div>
                                            <div className={`w-full rounded-full h-1.5 ${darkMode ? 'bg-gray-200' : 'bg-gray-700'
                                                }`}>
                                                <div
                                                    className="bg-[#FEC544] h-1.5 rounded-full"
                                                    style={{ width: `${skill.percentage}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SkillsSection;