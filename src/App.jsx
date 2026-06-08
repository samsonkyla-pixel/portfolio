import { useState, useEffect } from 'react';
import HeroSection from './components/HeroSection';
import ExperienceSection from './components/ExperienceSection';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import FooterSection from './components/FooterSection';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  return (
    <div className="portfolio-container">
      <HeroSection darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} />
      <ExperienceSection />
      <AboutSection />
      <ProjectsSection />
      <FooterSection />
    </div>
  );
}

export default App;
