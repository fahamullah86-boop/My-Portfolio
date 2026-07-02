import React from 'react';
import { motion } from 'framer-motion';



const Hero = () => {
  return (
    <section className="relative w-full h-screen flex flex-col md:flex-row items-center justify-center px-6 sm:px-12 lg:px-24 overflow-hidden">


      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-12 mt-16 md:mt-0">
        
        {/* Text */}
        <motion.div 
          className="flex-1 text-center md:text-left"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-xl md:text-2xl text-accent font-semibold tracking-wider mb-2 uppercase">Full Stack Developer</h2>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Hi, I'm <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Faham Ullah</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mb-8 leading-relaxed">
            I am a 6th-semester BSc Software Engineering student at the <span className="text-white font-semibold">University of Lahore</span>. 
            I have designed and developed numerous full-stack web applications, turning complex ideas into beautiful, responsive interfaces and stunning 3D experiences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="px-8 py-4 bg-primary hover:bg-blue-600 text-white rounded-full font-medium transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(59,130,246,0.5)]">
              View My Work
            </button>
            <button className="px-8 py-4 bg-transparent border border-gray-600 hover:border-white text-white rounded-full font-medium transition-all hover:bg-white/5">
              Contact Me
            </button>
          </div>
        </motion.div>

        {/* Profile Image */}
        <motion.div 
          className="flex-1 flex justify-center md:justify-end"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative w-64 h-64 md:w-96 md:h-96">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-full animate-spin-slow opacity-50 blur-2xl"></div>
            <img 
              src="/profile.png" 
              alt="Faham Ullah" 
              className="relative z-10 w-full h-full object-cover rounded-full border-4 border-surface shadow-2xl drop-shadow-[0_0_30px_rgba(139,92,246,0.3)]"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
