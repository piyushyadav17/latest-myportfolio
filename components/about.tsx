"use client";

import { motion } from "framer-motion";
import { Users, Target, Zap, Code2 } from "lucide-react";

export default function About() {
  const stats = [
    {
      icon: <Code2 className="w-6 h-6" />,
      value: "6+",
      label: "Projects Shipped",
      color: "primary"
    },
    {
      icon: <Target className="w-6 h-6" />,
      value: "1+",
      label: "Years Experience",
      color: "accent"
    },
    {
      icon: <Users className="w-6 h-6" />,
      value: "100%",
      label: "Client Satisfaction",
      color: "primary"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      value: "7+",
      label: "Technologies",
      color: "accent"
    },
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-6 bg-gradient-to-b from-primary to-accent rounded-full" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">About</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Who I <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Am</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-foreground/80 leading-relaxed">
              I'm a passionate <span className="font-semibold text-primary">React Native developer</span> specializing in building high-performance cross-platform mobile applications for Android and iOS. I focus on creating scalable, user-friendly, and visually appealing mobile experiences using modern technologies and best development practices.
            </p>

            <p className="text-lg text-foreground/80 leading-relaxed">
              Beyond mobile, I have strong experience in <span className="font-semibold text-accent">frontend web development</span> using React and Next.js. I work with REST API integration, Redux for state management, and responsive UI implementation to deliver clean, maintainable, and efficient applications.
            </p>

            <p className="text-lg text-foreground/80 leading-relaxed">
              My goal is to bridge the gap between great design and robust engineering, creating applications that not only look beautiful but perform flawlessly. I'm continuously learning and improving to stay updated with the latest industry trends.
            </p>

            <div className="pt-6">
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05, x: 5 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 text-primary font-semibold hover:text-accent transition-colors"
              >
                View my projects
                <span className="text-xl">→</span>
              </motion.a>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className={`relative p-6 rounded-xl border overflow-hidden group cursor-pointer transition-all duration-300 ${
                  stat.color === "primary"
                    ? "bg-primary/10 border-primary/30 hover:bg-primary/15 hover:border-primary/50"
                    : "bg-accent/10 border-accent/30 hover:bg-accent/15 hover:border-accent/50"
                }`}
              >
                {/* Background glow */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                  stat.color === "primary"
                    ? "bg-primary/5"
                    : "bg-accent/5"
                }`} />

                <div className="relative z-10">
                  <div className={`mb-3 w-10 h-10 rounded-lg flex items-center justify-center ${
                    stat.color === "primary"
                      ? "bg-primary/20 text-primary"
                      : "bg-accent/20 text-accent"
                  }`}>
                    {stat.icon}
                  </div>
                  <div className={`text-3xl font-bold mb-2 ${
                    stat.color === "primary" ? "text-primary" : "text-accent"
                  }`}>
                    {stat.value}
                  </div>
                  <p className="text-foreground/70 text-sm font-medium">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Technical Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-card border border-border/60 rounded-xl p-8 md:p-10"
        >
          <h3 className="text-2xl font-bold mb-8">Mobile Development Focus</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-semibold text-primary mb-3 flex items-center gap-2">
                <span className="w-1 h-5 bg-primary rounded-full" />
                Cross-Platform
              </h4>
              <p className="text-foreground/70 text-sm leading-relaxed">
                React Native & Expo for building native-feeling apps that work on Android and iOS with shared codebase.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-accent mb-3 flex items-center gap-2">
                <span className="w-1 h-5 bg-accent rounded-full" />
                State Management
              </h4>
              <p className="text-foreground/70 text-sm leading-relaxed">
                Redux, Context API, and modern state solutions for predictable and maintainable application state.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-primary mb-3 flex items-center gap-2">
                <span className="w-1 h-5 bg-primary rounded-full" />
                Backend Integration
              </h4>
              <p className="text-foreground/70 text-sm leading-relaxed">
                REST API integration, Firebase authentication, real-time databases, and secure data handling.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

