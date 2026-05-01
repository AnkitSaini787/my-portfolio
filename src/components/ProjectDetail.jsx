"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Sparkles, Zap, Code2, Layers, ChevronRight } from "lucide-react";
import Link from "next/link";

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
};

export default function ProjectDetail({ project }) {
  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-muted-foreground text-xl">Project not found.</p>
      </div>
    );
  }

  return (
    <div className="project-detail-page min-h-screen bg-background text-foreground overflow-x-hidden relative">
      {/* Animated Background Orbs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className="project-orb project-orb-1"
          style={{ background: project.gradient }}
        />
        <div
          className="project-orb project-orb-2"
          style={{ background: project.gradient }}
        />
        <div
          className="project-orb project-orb-3"
          style={{ background: project.gradient }}
        />
      </div>

      {/* Top Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 glass"
        style={{ borderBottom: `1px solid ${project.color}22` }}
      >
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/#projects"
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-medium">Back to Portfolio</span>
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-2xl">{project.icon}</span>
            <span className="text-sm font-bold hidden sm:inline">{project.shortTitle}</span>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative pt-28 pb-20 px-6">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-center"
          >
            {/* Category Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-6 tracking-wider uppercase"
              style={{
                background: `${project.color}18`,
                color: project.color,
                border: `1px solid ${project.color}33`,
              }}
            >
              <Sparkles size={14} />
              {project.category}
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="text-4xl sm:text-5xl md:text-7xl font-black mb-6 leading-tight"
            >
              <span className="project-hero-title" style={{ "--project-color": project.color }}>
                {project.title.split("–")[0]}
              </span>
              {project.title.includes("–") && (
                <>
                  <br />
                  <span
                    className="project-title-gradient"
                    style={{ backgroundImage: project.gradient }}
                  >
                    {project.title.split("–")[1]}
                  </span>
                </>
              )}
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              {project.tagline}
            </motion.p>

            {/* Floating Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-wrap justify-center gap-4 mt-10"
            >
              {[
                { label: "Features", value: project.features.length + "+" },
                { label: "Tech Used", value: (project.techStack.core.length + project.techStack.libraries.length + project.techStack.backend.length) + "+" },
                { label: "Architecture Steps", value: project.architecture.length },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.9 + i * 0.1 }}
                  className="glass rounded-2xl px-6 py-4 text-center"
                  style={{ borderColor: `${project.color}22` }}
                >
                  <div
                    className="text-2xl font-black"
                    style={{ color: project.color }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Description Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden"
          >
            <div
              className="absolute top-0 left-0 w-full h-1 rounded-t-3xl"
              style={{ backgroundImage: project.gradient }}
            />
            <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-3">
              <Zap size={24} style={{ color: project.color }} />
              About the Project
            </h2>
            <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
              {project.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              Key{" "}
              <span className="project-title-gradient" style={{ backgroundImage: project.gradient }}>
                Features
              </span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Everything this app brings to the table
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {project.features.map((feature, index) => (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="feature-card glass rounded-2xl p-6 group cursor-default relative overflow-hidden"
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${project.color}12, transparent 70%)`,
                  }}
                />
                <div className="relative z-10">
                  <div className="text-3xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="font-bold text-sm mb-2 group-hover:text-foreground transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              <span className="project-title-gradient" style={{ backgroundImage: project.gradient }}>
                Technology
              </span>{" "}
              Stack
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Tools & frameworks powering this project
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { key: "core", label: "Core Technologies", icon: <Code2 size={20} /> },
              { key: "libraries", label: "Libraries & SDKs", icon: <Layers size={20} /> },
              { key: "backend", label: "Backend & Data", icon: <Zap size={20} /> },
            ].map((section, si) => (
              <motion.div
                key={section.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: si * 0.15 }}
                className="glass rounded-2xl overflow-hidden"
              >
                <div
                  className="px-6 py-4 flex items-center gap-2 font-bold text-sm"
                  style={{
                    backgroundImage: project.gradient,
                    color: "#fff",
                  }}
                >
                  {section.icon}
                  {section.label}
                </div>
                <div className="p-4 space-y-2">
                  {project.techStack[section.key].map((tech, ti) => (
                    <motion.div
                      key={tech.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: si * 0.1 + ti * 0.05 }}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-muted/50 transition-colors group"
                    >
                      <span className="text-xl group-hover:scale-110 transition-transform">
                        {tech.icon}
                      </span>
                      <span className="text-sm font-medium">{tech.name}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture / How It Works Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              How It{" "}
              <span className="project-title-gradient" style={{ backgroundImage: project.gradient }}>
                Works
              </span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Architecture & workflow overview
            </p>
          </motion.div>

          <div className="relative">
            {/* Vertical timeline line */}
            <div
              className="absolute left-8 top-0 bottom-0 w-px hidden md:block"
              style={{ backgroundImage: project.gradient }}
            />

            <div className="space-y-6">
              {project.architecture.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-6 items-start"
                >
                  {/* Step Number */}
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="hidden md:flex shrink-0 w-16 h-16 rounded-2xl items-center justify-center font-black text-lg text-white relative z-10"
                    style={{ backgroundImage: project.gradient }}
                  >
                    {step.step}
                  </motion.div>

                  {/* Content */}
                  <div className="glass rounded-2xl p-6 flex-1 group hover:border-primary/30 transition-colors">
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className="md:hidden text-xs font-bold px-2 py-1 rounded-lg text-white"
                        style={{ backgroundImage: project.gradient }}
                      >
                        {step.step}
                      </span>
                      <h3 className="font-bold text-base">{step.title}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden"
          >
            <div
              className="absolute bottom-0 left-0 w-full h-1 rounded-b-3xl"
              style={{ backgroundImage: project.gradient }}
            />
            <h2 className="text-2xl md:text-3xl font-bold mb-8 flex items-center gap-3">
              <Sparkles size={24} style={{ color: project.color }} />
              My Role & Contributions
            </h2>
            <div className="space-y-4">
              {project.highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="flex items-start gap-4 group"
                >
                  <div
                    className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold mt-0.5 group-hover:scale-110 transition-transform"
                    style={{ backgroundImage: project.gradient }}
                  >
                    <ChevronRight size={16} />
                  </div>
                  <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                    {highlight}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Back to Portfolio CTA */}
      <section className="py-20 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Link
            href="/#projects"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold text-white transition-all hover:scale-105 hover:shadow-2xl"
            style={{ backgroundImage: project.gradient }}
          >
            <ArrowLeft size={18} />
            Back to All Projects
          </Link>
        </motion.div>
      </section>

      {/* Footer credit */}
      <footer className="py-8 text-center text-sm text-muted-foreground border-t border-border/50">
        <p>
          Developed by{" "}
          <span className="font-bold text-foreground">Ankit Saini</span>
        </p>
      </footer>
    </div>
  );
}
