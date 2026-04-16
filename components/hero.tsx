"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Code2, Smartphone } from "lucide-react";
import { useEffect, useState } from "react";

export default function Hero() {
  const rolesData = [
    "React Native Developer(Android & iOS)",
    "frontend developer",
  ];

  const [displayText, setDisplayText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  const typingSpeed = 80;
  const deletingSpeed = 50;
  const pauseTime = 2000;

  const currentRole = rolesData[loopNum % rolesData.length];

  useEffect(() => {
    const handleTyping = () => {
      if (isDeleting) {
        setDisplayText(currentRole.substring(0, currentIndex - 1));
        setCurrentIndex(currentIndex - 1);
      } else {
        setDisplayText(currentRole.substring(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      }

      if (!isDeleting && currentIndex === currentRole.length) {
        setTimeout(() => setIsDeleting(true), pauseTime);
      } else if (isDeleting && currentIndex === 0) {
        setIsDeleting(false);
        setLoopNum((prev) => prev + 1);
      }
    };

    const timer = setTimeout(
      handleTyping,
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timer);
  }, [currentIndex, isDeleting, currentRole]);

  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "Piyush_yadav_resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="min-h-screen flex items-center justify-center pt-28 px-4 pb-20 relative overflow-hidden">
      {/* Gradient Background Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl opacity-20 pointer-events-none" />
      <div className="absolute bottom-40 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-20 pointer-events-none" />

      <motion.div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Role Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full"
        >
          <Smartphone className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-primary">React Native Developer</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex justify-center mb-6"
        >
          <img
            src="/profile.jpg"
            alt="Piyush Yadav"
            className="w-32 h-32 rounded-full object-cover border-4 border-primary shadow-lg"
          />
        </motion.div>


        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-balance"
        >
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Piyush Yadav
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-8"
        >
          <p className="text-lg sm:text-xl text-foreground/70 mb-2">
            I specialize in building
          </p>
          <div className="h-10 flex items-center justify-center">
            <span className="text-2xl sm:text-3xl font-semibold text-primary">
              {displayText}
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="ml-1 text-accent"
              >
                |
              </motion.span>
            </span>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-foreground/60 text-lg max-w-2xl mx-auto mb-12 leading-relaxed text-balance"
        >
          Cross-platform mobile applications for Android and iOS with React Native, Expo, and Firebase. I build scalable, user-friendly experiences with modern technologies and best practices.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all"
          >
            View My Projects
            <ArrowRight className="w-4 h-4" />
          </motion.a>

          <motion.button
            onClick={handleDownloadResume}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-primary/40 text-primary rounded-lg font-semibold hover:bg-primary/10 transition-all"
          >
            <Download className="w-4 h-4" />
            Download Resume
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 pt-16 border-t border-border/40 grid grid-cols-3 gap-8 text-center"
        >
          <div>
            <div className="text-3xl font-bold text-primary">6+</div>
            <p className="text-foreground/60 text-sm mt-2">Projects Shipped</p>
          </div>
          <div>
            <div className="text-3xl font-bold text-accent">1+</div>
            <p className="text-foreground/60 text-sm mt-2">Years Experience</p>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary">100%</div>
            <p className="text-foreground/60 text-sm mt-2">User Focused</p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
