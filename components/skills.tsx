"use client";

import { motion } from "framer-motion";
import { Code2, Smartphone, Wrench } from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      title: "Mobile",
      icon: <Smartphone className="w-6 h-6" />,
      color: "primary",
      skills: [
        "React Native",
        "Expo",
        "Native Modules",
        "Firebase",
        "Redux",
        "React Navigation",
      ],
    },
    {
      title: "Frontend",
      icon: <Code2 className="w-6 h-6" />,
      color: "accent",
      skills: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion",
        "Responsive Design",
      ],
    },
    {
      title: "Tools & Backend",
      icon: <Wrench className="w-6 h-6" />,
      color: "primary",
      skills: [
        "REST APIs",
        "Git",
        "Testing",
        "Vite",
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const skillVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.3 },
    },
  };

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-6 bg-gradient-to-b from-primary to-accent rounded-full" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Expertise</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Skills</span>
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl">
            A comprehensive toolkit of modern technologies and frameworks for building scalable mobile and web applications.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className={`group relative bg-card border rounded-xl p-8 hover:shadow-xl transition-all duration-300 overflow-hidden ${
                category.color === "primary"
                  ? "border-primary/30 hover:border-primary/60"
                  : "border-accent/30 hover:border-accent/60"
              }`}
            >
              {/* Background glow on hover */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300 ${
                category.color === "primary" ? "bg-primary" : "bg-accent"
              }`} />

              <div className="relative z-10">
                {/* Icon */}
                <div className={`mb-6 w-12 h-12 rounded-lg flex items-center justify-center ${
                  category.color === "primary"
                    ? "bg-primary/20 text-primary"
                    : "bg-accent/20 text-accent"
                }`}>
                  {category.icon}
                </div>

                {/* Title */}
                <h3 className={`text-2xl font-bold mb-8 ${
                  category.color === "primary" ? "text-primary" : "text-accent"
                }`}>
                  {category.title}
                </h3>

                {/* Skills List */}
                <div className="space-y-4">
                  {category.skills.map((skill, i) => (
                    <motion.div
                      key={i}
                      variants={skillVariants}
                      className="flex items-center gap-3 group/item"
                    >
                      <div className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        category.color === "primary"
                          ? "bg-primary group-hover/item:w-3 group-hover/item:h-3"
                          : "bg-accent group-hover/item:w-3 group-hover/item:h-3"
                      }`} />
                      <span className="text-foreground/80 font-medium group-hover/item:text-foreground transition-colors">
                        {skill}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Proficiency Level */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 pt-16 border-t border-border/40"
        >
          <h3 className="text-xl font-bold mb-8">Proficiency Levels</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { name: "React Native & Mobile", level: 95 },
              { name: "Frontend Development", level: 90 },
              { name: "REST APIs & Backend", level: 85 },
              { name: "Web Technologies", level: 92 },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-semibold text-foreground">{item.name}</span>
                  <span className="text-sm text-foreground/60">{item.level}%</span>
                </div>
                <div className="h-2 bg-card rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.level}%` }}
                    transition={{ duration: 1, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
