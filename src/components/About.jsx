"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">About <span className="text-gradient">Me</span></h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold mb-4">A bit about my journey</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              I am a responsible and detail-oriented developer graduating with a Bachelor's degree in Computer Application. 
              With hands-on experience in full-stack web development, AI-assisted development (vibe coding), and automation workflows, 
              I am passionate about shipping fast, solving real-world business problems, and building intelligent systems.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I am looking forward to growing through impactful work experiences and creating digital solutions that make a difference.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            {/* Education Timeline */}
            <div className="glass p-6 rounded-2xl border border-border">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold">Education</h4>
                  <p className="text-sm text-muted-foreground">My academic background</p>
                </div>
              </div>
              
              <div className="pl-6 border-l-2 border-border/50 relative">
                <div className="absolute w-3 h-3 bg-primary rounded-full -left-[7px] top-2"></div>
                <h5 className="font-bold text-lg">Bachelor of Computer Application (BCA)</h5>
                <p className="text-primary font-medium text-sm mb-2">Indian Academy Degree College, Bengaluru</p>
                <p className="text-muted-foreground text-sm">Graduated with hands-on experience in modern web technologies and software engineering principles.</p>
              </div>
            </div>

            {/* Certifications */}
            <div className="glass p-6 rounded-2xl border border-border">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent-foreground">
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold">Certifications</h4>
                  <p className="text-sm text-muted-foreground">Continuous learning</p>
                </div>
              </div>
              
              <ul className="space-y-3 pl-2">
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 bg-accent-foreground rounded-full mt-2"></span>
                  <span className="text-muted-foreground">Android 14 & Kotlin Development with Masterclass — <span className="text-foreground font-medium">Udemy</span></span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 bg-accent-foreground rounded-full mt-2"></span>
                  <span className="text-muted-foreground">Data Analytics using Power BI — <span className="text-foreground font-medium">Edify Institute</span></span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
