import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Code } from 'lucide-react';

const projects = [
  {
    title: "Zahedas.com",
    description: "A full-stack e-commerce solution with React, Node.js, and MySQL. Features real-time inventory and secure checkout.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1000&auto=format&fit=crop",
    tags: ["React", "Node", "MySQL", "Tailwind"],
    link: "https://zahedas.com"
  },
  {
    title: "ThePrepNexus.com",
    description: "A sleek, responsive business website built with modern web technologies for a professional online presence.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
    tags: ["React", "Tailwind", "PHP", "MySQL"],
    link: "https://theprepnexus.com"
  }
];

const Projects = () => {
  return (
    <section className="py-24 bg-surface text-white" id="projects">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
        
        <div className="text-center mb-16">
          <h2 className="text-primary font-semibold uppercase tracking-wider mb-2">Portfolio</h2>
          <h3 className="text-3xl md:text-5xl font-bold">Featured Projects</h3>
        </div>

        <div className="flex flex-wrap justify-center gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-background rounded-2xl overflow-hidden border border-gray-800 group w-full md:w-[calc(50%-2rem)]"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  {project.link !== "#" ? (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm transition-colors">
                      <ExternalLink className="w-6 h-6" />
                    </a>
                  ) : (
                    <button className="p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm transition-colors">
                      <ExternalLink className="w-6 h-6" />
                    </button>
                  )}
                  <button className="p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm transition-colors">
                    <Code className="w-6 h-6" />
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <h4 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{project.title}</h4>
                <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-surface border border-gray-700 rounded-full text-xs font-medium text-gray-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <button className="px-8 py-3 rounded-full border border-gray-600 hover:border-white transition-colors text-white font-medium">
            View All Projects
          </button>
        </div>

      </div>
    </section>
  );
};

export default Projects;
