import React, { Suspense } from 'react';
import Hero from './components/Hero';
import Services from './components/Services';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="relative w-full min-h-screen bg-background">
      <Suspense fallback={<div className="flex h-screen items-center justify-center text-white">Loading...</div>}>
        <Hero />
        <Services />
        <Skills />
        <Projects />
        <Contact />
      </Suspense>
    </div>
  );
}

export default App;
