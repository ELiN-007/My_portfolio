import { useState } from 'react';
import { portfolioData } from './data/portfolioData';
import Navbar from './components/portfolio/Navbar';
import Hero from './components/portfolio/Hero';
import About from './components/portfolio/About';
import Skills from './components/portfolio/Skills';
import Projects from './components/portfolio/Projects';
import Experience from './components/portfolio/Experience';
import Services from './components/portfolio/Services';
import Testimonials from './components/portfolio/Testimonials';
import Contact from './components/portfolio/Contact';
import Footer from './components/portfolio/Footer';
import './App.css';

function App() {
  const [isDark, setIsDark] = useState<boolean>(true);

  return (
    <div className="app-root" data-theme={isDark ? 'dark' : 'light'}>
      <Navbar isDark={isDark} onToggle={() => setIsDark((d) => !d)} />
      <Hero isDark={isDark} data={portfolioData.personal} stats={portfolioData.stats} />
      <About isDark={isDark} data={portfolioData.personal} />
      <Skills isDark={isDark} skills={portfolioData.skills} />
      {portfolioData.projects.length > 0 && (
        <Projects isDark={isDark} projects={portfolioData.projects} />
      )}
      <Experience isDark={isDark} experiences={portfolioData.experiences} />
      {portfolioData.services.length > 0 && (
        <Services isDark={isDark} services={portfolioData.services} />
      )}
      {portfolioData.testimonials.length > 0 && (
        <Testimonials isDark={isDark} testimonials={portfolioData.testimonials} />
      )}
      <Contact isDark={isDark} data={portfolioData.personal} />
      <Footer isDark={isDark} social={portfolioData.personal.social} />
    </div>
  );
}

export default App;
