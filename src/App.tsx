import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { About } from './components/About';
import { TechStack } from './components/TechStack';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { EducationAndMore } from './components/Education';
import { Contact } from './components/Contact';
import { Instagram } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-cyber-bg pb-20 md:pb-0 relative overflow-hidden">
      <div className="absolute inset-0 bento-line-bg pointer-events-none z-0"></div>
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Stats />
        <About />
        <TechStack />
        <Experience />
        <Projects />
        <EducationAndMore />
        <Contact />
        
        {/* Footer */}
        <footer className="py-8 text-center text-cyber-muted text-lg border-t border-cyber-secondary/20 bg-black/50 flex flex-col items-center">
          <div className="mb-4 flex justify-center">
            <a href="https://instagram.com/aman.singh_1011" target="_blank" rel="noreferrer" className="text-cyber-muted hover:text-cyber-primary transition-colors p-3 bg-white/5 rounded-full flex items-center justify-center border border-white/10 hover:border-cyber-primary/50" aria-label="Instagram">
              <Instagram size={24} />
            </a>
          </div>
          <p>&copy; {new Date().getFullYear()} Aman Singh.</p>
        </footer>
      </div>
    </div>
  );
}
