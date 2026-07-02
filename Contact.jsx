import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';

const Contact = () => {
  return (
    <section className="py-24 bg-background text-white relative" id="contact">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
        
        <div className="text-center mb-16">
          <h2 className="text-accent font-semibold uppercase tracking-wider mb-2">Get in touch</h2>
          <h3 className="text-3xl md:text-5xl font-bold">Let's work together</h3>
        </div>

        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Contact Info */}
          <motion.div 
            className="flex-1 space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="text-2xl font-bold mb-6">Contact Information</h4>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Whether you have a question about a project, need a custom website, or just want to say hi, my inbox is always open.
            </p>
            
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 bg-surface rounded-full flex items-center justify-center text-primary">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Email Me</p>
                <p className="font-medium">Fahamullah86@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="w-12 h-12 bg-surface rounded-full flex items-center justify-center text-secondary">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Call Me</p>
                <p className="font-medium">+92 3328196504</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="w-12 h-12 bg-surface rounded-full flex items-center justify-center text-accent">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-400">Location</p>
                <p className="font-medium">Available Worldwide</p>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div 
            className="flex-1 bg-surface p-8 md:p-10 rounded-3xl border border-gray-800 shadow-2xl"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form action="https://formspree.io/f/xlgyojdg" method="POST" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Your Name</label>
                  <input type="text" name="name" required className="w-full bg-background border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors text-white" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Your Email</label>
                  <input type="email" name="email" required className="w-full bg-background border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors text-white" placeholder="john@example.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Subject</label>
                <input type="text" name="subject" required className="w-full bg-background border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors text-white" placeholder="Project Inquiry" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Message</label>
                <textarea name="message" required rows="5" className="w-full bg-background border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors text-white resize-none" placeholder="Tell me about your project..."></textarea>
              </div>
              <button type="submit" className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white font-bold py-4 rounded-xl transition-opacity shadow-lg">
                Send Message
              </button>
            </form>
          </motion.div>

        </div>
      </div>
      
      <div className="mt-24 border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Faham Ullah. All rights reserved.</p>
      </div>
    </section>
  );
};

export default Contact;
