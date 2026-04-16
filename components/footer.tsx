"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, Mail } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    { icon: <Mail className="w-4 h-4" />, href: "mailto:piyushhyadavv21@gmail.com", label: "Email" },
    { icon: <Github className="w-4 h-4" />, href: "https://github.com/piyushyadav17", label: "GitHub" },
    { icon: <Linkedin className="w-4 h-4" />, href: "https://www.linkedin.com/in/piyush-yadav-a5603521b/", label: "LinkedIn" },
  ]

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-card/50 border-t border-border/40 py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8 pb-8 border-b border-border/40">
          {/* Brand */}
          <div>
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="mb-2"
            >
              <span className="text-lg font-bold text-foreground">Piyush  </span>
              <span className="text-lg font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Yadav</span>
            </motion.div>
            <p className="text-sm text-foreground/60">
              React Native & Mobile Developer
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2 text-sm">
              <a href="#about" className="text-foreground/70 hover:text-primary transition-colors">About</a>
              <a href="#skills" className="text-foreground/70 hover:text-primary transition-colors">Skills</a>
              <a href="#projects" className="text-foreground/70 hover:text-primary transition-colors">Projects</a>
              <a href="#contact" className="text-foreground/70 hover:text-primary transition-colors">Contact</a>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Connect</h4>
            <div className="flex gap-3">
              {footerLinks.map((link, idx) => (
                <motion.a
                  key={idx}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 bg-primary/10 border border-primary/30 rounded-lg flex items-center justify-center text-foreground/70 hover:text-primary hover:border-primary/60 transition-all"
                  title={link.label}
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-foreground/60">
          <p>© {currentYear} Piyush Yadav. All rights reserved.</p>
          <p>
            Crafted with passion using Next.js, React, and Framer Motion
          </p>
        </div>
      </div>
    </motion.footer>
  )
}
