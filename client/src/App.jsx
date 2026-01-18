import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden selection:bg-indigo-500 selection:text-white">
      {/* Background is handled by body in index.css */}

      <Navbar />

      <main>
        <Hero />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-dark-border to-transparent"></div>
        </div>
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <footer className="py-12 border-t border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-black transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-zinc-600 dark:text-zinc-400 text-sm">
            © {new Date().getFullYear()} <span className="text-zinc-900 dark:text-white font-medium">Sonali Surwade</span>.
           
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
