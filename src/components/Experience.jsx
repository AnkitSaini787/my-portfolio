"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    id: 1,
    role: "AI Automation Specialist",
    company: "Freelance / Self-Employed",
    duration: "Mar 2026 - Present",
    description: "Built autonomous voice call agents and personal assistants using OpenClaw and Vapi.ai. Designed automated workflows for lead generation via interactive voice calls and SMS/messaging, streamlining customer outreach and support.",
    skills: ["Vapi.ai", "OpenClaw", "AI Voice Agents", "Lead Generation", "Automation"]
  },
  {
    id: 2,
    role: "Full Stack Developer",
    company: "Tech Innovators",
    duration: "Jan 2026 - Present",
    description: "Developed and maintained responsive web applications using React, Next.js, and Tailwind CSS. Implemented complex UI features and integrated RESTful APIs to enhance user experience.",
    skills: ["React", "Next.js", "Tailwind CSS", "Node.js"]
  },
  {
    id: 3,
    role: "Android Developer",
    smallBadge: "Published apps on Play Store",
    company: "Self-Employed",
    duration: "Nov 2025 - Feb 2026",
    description: "Developed native Android applications using Kotlin and Jetpack Compose. Managed the entire application lifecycle, from conception to successfully publishing and maintaining apps on the Google Play Store.",
    skills: ["Kotlin", "Jetpack Compose", "Google Play Console", "Firebase"]
  },
  {
    id: 4,
    role: "Freelance Web Developer",
    company: "Self-Employed",
    duration: "Oct 2025 - Dec 2025",
    description: "Designed and built custom websites for local businesses. Handled everything from client communication to deployment and maintenance.",
    skills: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">My <span className="text-gradient">Experience</span></h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative border-l-2 border-border/50 ml-4 md:ml-0 md:pl-0">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="mb-12 relative pl-8 md:pl-12"
              >
                {/* Timeline Dot */}
                <div className="absolute w-5 h-5 bg-background border-4 border-primary rounded-full -left-[11px] top-1"></div>
                
                <div className="glass p-6 md:p-8 rounded-2xl border border-border hover:border-primary/50 transition-all duration-300 group">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300 flex flex-wrap items-center gap-x-3 gap-y-1">
                        {exp.role}
                        {exp.smallBadge && (
                          <span className="text-xs font-normal text-muted-foreground border border-border/50 px-2.5 py-0.5 rounded-full bg-background/50 whitespace-nowrap">
                            {exp.smallBadge}
                          </span>
                        )}
                      </h3>
                      <div className="flex items-center gap-2 text-primary font-medium mt-1">
                        <Briefcase size={16} />
                        <span>{exp.company}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 text-muted-foreground text-sm bg-accent/30 px-3 py-1.5 rounded-full w-fit">
                      <Calendar size={14} />
                      <span>{exp.duration}</span>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {exp.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill, i) => (
                      <span 
                        key={i} 
                        className="text-xs font-medium bg-secondary text-secondary-foreground px-3 py-1 rounded-full border border-border/50"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
