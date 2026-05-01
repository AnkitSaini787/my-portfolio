"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 w-full h-full -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>
      
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-12">
        <motion.div 
          className="flex-1 text-center md:text-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-2 rounded-full glass mb-6 text-sm font-medium text-primary"
          >
            👋 Welcome to my portfolio
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-6"
          >
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-4">
              Hi 👋, I'm <span className="text-gradient">AnkiT SaiNi</span>
            </h1>
            <h3 className="text-xl md:text-2xl text-muted-foreground font-medium mb-6">
              🚀 AI Developer | Full Stack Builder | Automation Enthusiast
            </h3>
            
            <div className="h-10 md:h-12 flex items-center justify-center md:justify-start overflow-hidden">
              {/* Desktop SVG - Left Aligned */}
              <img 
                src="https://readme-typing-svg.herokuapp.com?font=Inter&weight=600&color=3b82f6&size=28&center=false&vCenter=true&width=600&lines=Building+AI+Powered+Apps;Full+Stack+Web+Developer;Automation+Expert;Always+Learning+New+Tech" 
                alt="Typing animation" 
                className="hidden md:block w-[600px] max-w-full"
              />
              {/* Mobile SVG - Center Aligned */}
              <img 
                src="https://readme-typing-svg.herokuapp.com?font=Inter&weight=600&color=3b82f6&size=20&center=true&vCenter=true&width=400&lines=Building+AI+Powered+Apps;Full+Stack+Web+Developer;Automation+Expert;Always+Learning+New+Tech" 
                alt="Typing animation" 
                className="block md:hidden w-full max-w-[400px] mx-auto"
              />
            </div>
          </motion.div>
          
          <motion.p 
            className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto md:mx-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            A passionate Full Stack Web Developer and AI Enthusiast specializing in 
            building intelligent systems, workflow automation, and scalable applications.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <a 
              href="#projects" 
              className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-medium flex items-center gap-2 hover:bg-primary/90 transition-all hover:scale-105 active:scale-95"
            >
              View Work <ArrowRight size={18} />
            </a>
            <a 
              href="/ankit_resume.pdf" 
              download="ankit_resume.pdf"
              target="_blank"
              className="px-8 py-3 rounded-full border border-border bg-card hover:bg-accent text-foreground font-medium flex items-center gap-2 transition-all hover:scale-105 active:scale-95"
            >
              Resume <Download size={18} />
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div 
            className="flex items-center justify-center md:justify-start gap-6 mt-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <a href="https://github.com/AnkitSaini787" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors hover:scale-110">
              <FaGithub size={24} />
            </a>
            <a href="https://www.linkedin.com/in/ankit-saini-317317389" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors hover:scale-110">
              <FaLinkedin size={24} />
            </a>
            <a href="mailto:ankitsingodiya123@gmail.com" className="text-muted-foreground hover:text-primary transition-colors hover:scale-110">
              <Mail size={24} />
            </a>
          </motion.div>
        </motion.div>

        {/* Right side visual element */}
        <motion.div 
          className="flex-1 hidden md:flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative w-72 h-72 lg:w-96 lg:h-96">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary to-purple-500 blur-3xl opacity-30 animate-pulse"></div>
            <div className="absolute inset-4 rounded-3xl glass transform rotate-3 hover:rotate-0 transition-all duration-500 flex items-center justify-center text-6xl shadow-2xl border-white/10 overflow-hidden">
               <div className="text-center font-mono text-sm text-muted-foreground p-6">
                 {`const developer = {
  name: 'Ankit Saini',
  skills: ['React', 'Node.js', 'AI Agent'],
  passion: 'Building the future',
};

console.log('Hello World!');`}
               </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
