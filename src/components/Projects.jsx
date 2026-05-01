"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { projectsData } from "@/data/projects";

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-6 tracking-wider uppercase bg-primary/10 text-primary border border-primary/20"
          >
            <Sparkles size={14} />
            My Work
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Real-world applications I&apos;ve built from scratch — each solving genuine business problems
          </p>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mt-6"></div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projectsData.map((project) => (
            <motion.div key={project.id} variants={cardVariants}>
              <Link
                href={`/projects/${project.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card-link group block glass rounded-2xl overflow-hidden border border-border hover:border-transparent transition-all duration-500 relative"
              >
                {/* Gradient border on hover */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
                  style={{
                    background: project.gradient,
                    padding: "1px",
                  }}
                />

                {/* Image Section */}
                <div className="relative h-52 overflow-hidden">
                  {/* Gradient overlay */}
                  <div
                    className="absolute inset-0 z-10 opacity-60 group-hover:opacity-80 transition-opacity duration-500"
                    style={{ backgroundImage: project.gradient }}
                  />
                  {/* Background image */}
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Icon + Category badge floating */}
                  <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                    <span className="text-3xl drop-shadow-lg">{project.icon}</span>
                  </div>
                  {/* Arrow indicator */}
                  <div className="absolute top-4 right-4 z-20">
                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white group-hover:bg-white/30 group-hover:scale-110 transition-all duration-300">
                      <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                  {/* Title overlay at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 z-20 p-5 bg-gradient-to-t from-black/70 to-transparent">
                    <h3 className="text-xl font-black text-white drop-shadow-lg">
                      {project.shortTitle}
                    </h3>
                    <span className="text-xs text-white/80 font-medium uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6">
                  <p className="text-muted-foreground text-sm mb-5 leading-relaxed line-clamp-3">
                    {project.tagline}
                  </p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.techStack.core.slice(0, 3).map((tech) => (
                      <span
                        key={tech.name}
                        className="px-3 py-1 rounded-full text-[11px] font-semibold border border-border/50 text-foreground bg-muted/50 flex items-center gap-1.5"
                      >
                        <span>{tech.icon}</span>
                        {tech.name}
                      </span>
                    ))}
                    {project.techStack.core.length > 3 && (
                      <span className="px-3 py-1 rounded-full text-[11px] font-semibold text-muted-foreground">
                        +{project.techStack.core.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* View Details button */}
                  <div
                    className="flex items-center gap-2 text-sm font-bold transition-all group-hover:gap-3"
                    style={{ color: project.color }}
                  >
                    View Full Details
                    <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
