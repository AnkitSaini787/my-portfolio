"use client";

import { motion } from "framer-motion";

const skillsCategories = [
  {
    title: "Frontend & UI",
    skills: [
      { name: "React.js", level: 90 },
      { name: "Next.js", level: 85 },
      { name: "HTML5 / CSS3", level: 95 },
      { name: "JavaScript", level: 90 },
      { name: "Tailwind / Bootstrap", level: 90 },
    ],
  },
  {
    title: "Backend & Database",
    skills: [
      { name: "Node.js", level: 80 },
      { name: "Python / Flask", level: 75 },
      { name: "PHP", level: 70 },
      { name: "MySQL", level: 85 },
      { name: "Firebase Firestore", level: 85 },
    ],
  },
  {
    title: "Cloud & Tools",
    skills: [
      { name: "Google Cloud Platform", level: 70 },
      { name: "Git / GitHub", level: 85 },
      { name: "VS Code / PyCharm", level: 95 },
      { name: "Postman", level: 80 },
    ],
  },
  {
    title: "AI & Vibe Coding",
    skills: [
      { name: "Prompt Engineering", level: 95 },
      { name: "AI Agent Development", level: 85 },
      { name: "Workflow Automation (n8n)", level: 80 },
      { name: "LLM APIs (Vertex, Gemini, ChatGPT)", level: 90 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Technical <span className="text-gradient">Skills</span></h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise, ranging from core web development to cutting-edge AI integrations.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {skillsCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass p-8 rounded-3xl"
            >
              <h3 className="text-xl font-bold mb-6 text-foreground">{category.title}</h3>
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-sm">{skill.name}</span>
                      <span className="text-xs text-muted-foreground font-mono">{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-background rounded-full overflow-hidden border border-border">
                      <motion.div
                        className="h-full bg-gradient-to-r from-primary to-purple-500 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 + (skillIndex * 0.1) }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
