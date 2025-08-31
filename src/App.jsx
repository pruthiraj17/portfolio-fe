import React, { useEffect } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import Navbar from './components/Navbar';
import HomeSection from './components/HomeSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ResumeSection from './components/ResumeSection';
import PortfolioSection from './components/PortfolioSection';
import BlogSection from './components/BlogSection';
import ContactSection from './components/ContactSection';
import FooterSection from './components/FooterSection';
import './App.css';

function App() {
  // Smooth scroll polyfill for Safari
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col bg-[#070E1B] dark:bg-white transition-colors duration-300">
        <Navbar />
        <main className="flex-1">
          <HomeSection />
          <AboutSection />
          <SkillsSection />
          <ResumeSection />
          <PortfolioSection />
          {/* <BlogSection /> */}
          <ContactSection />
        </main>
        <FooterSection />
      </div>
    </ThemeProvider>
  );
}

export default App;
