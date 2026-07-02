import React from 'react';
import { motion } from 'framer-motion';

const skills = [
  { name: 'PHP', level: 90, color: '#777BB4' },
  { name: 'React', level: 95, color: '#61DAFB' },
  { name: 'Node.js', level: 85, color: '#339933' },
  { name: 'Three.js', level: 75, color: '#000000' },
  { name: 'HTML5', level: 100, color: '#E34F26' },
  { name: 'Tailwind CSS', level: 90, color: '#06B6D4' },
  { name: 'JavaScript', level: 95, color: '#F7DF1E' },
  { name: 'MySQL', level: 85, color: '#4479A1' },
];

const Skills = () => {
  return (
    <section className="py-24 bg-background text-white relative overflow-hidden" id="skills">
      
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary rounded-full blur-[100px]"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-secondary rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24 relative z-10">
        
        <div className="mb-16">
          <h2 className="text-secondary font-semibold uppercase tracking-wider mb-2">My Stack</h2>
          <h3 className="text-3xl md:text-5xl font-bold">Skills & Technologies</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
          {skills.map((skill, index) => (
            <div key={index} className="w-full">
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold text-lg">{skill.name}</span>
                <span className="text-gray-400">{skill.level}%</span>
              </div>
              <div className="h-3 w-full bg-surface rounded-full overflow-hidden border border-gray-800">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 + (index * 0.1), ease: "easeOut" }}
                  className="h-full rounded-full"
                  style={{ 
                    background: `linear-gradient(90deg, ${skill.color}aa 0%, ${skill.color} 100%)`,
                    boxShadow: `0 0 10px ${skill.color}88`
                  }}
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
