import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Layout, Smartphone, Database } from 'lucide-react';

const services = [
  {
    title: "Full Stack Websites",
    description: "End-to-end web applications with robust backends and dynamic, responsive frontends using React, Node, and MySQL.",
    icon: <Globe className="w-8 h-8 text-primary" />
  },
  {
    title: "Landing Pages",
    description: "High-converting, visually stunning landing pages designed to capture leads and wow your audience.",
    icon: <Layout className="w-8 h-8 text-secondary" />
  },
  {
    title: "Portfolios & Business",
    description: "Custom digital experiences tailored to elevate your personal brand or business identity.",
    icon: <Smartphone className="w-8 h-8 text-accent" />
  },
  {
    title: "3D Web Experiences",
    description: "Interactive and immersive 3D elements integrated right into the browser using Three.js.",
    icon: <Database className="w-8 h-8 text-white" />
  }
];

const Services = () => {
  return (
    <section className="py-24 bg-surface text-white" id="services">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
        
        <div className="text-center mb-16">
          <h2 className="text-primary font-semibold uppercase tracking-wider mb-2">What I Do</h2>
          <h3 className="text-3xl md:text-5xl font-bold">My Expertise</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-background p-8 rounded-2xl border border-gray-800 hover:border-gray-600 transition-colors group hover:-translate-y-2 duration-300 shadow-xl"
            >
              <div className="mb-6 p-4 bg-surface rounded-xl inline-block group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold mb-3">{service.title}</h4>
              <p className="text-gray-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
