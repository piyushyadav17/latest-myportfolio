"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Smartphone, Globe, Star } from "lucide-react";

const projects = [
  {
    title: "Amor – Dating & Social App",
    description: "A Gen Z-focused dating and social networking mobile application. Enables campus-based connections, interest-driven group chats, anonymous conversations, and swipe-based matching.",
    tags: ["React Native", "Redux", "REST API", "Real-time Chat"],
    link: "https://play.google.com/store/apps/details?id=com.amorasia&hl=en_IN",
    type: "mobile",
    image: "/AMOR.webp",
    featured: true,
    bg: "from-pink-200 to-pink-400",
  },
  {
    title: "Zesto Stays – Tenant App",
    description: "A rental management mobile application built with React Native. Simplifies the tenant experience with move-in formalities, online rent payments, receipts, and complaint tracking.",
    tags: ["React Native", "Redux", "REST API", "Secure Payments"],
    link: "https://play.google.com/store/apps/details?id=com.kipinn.zestostays&hl=en_IN",
    type: "mobile",
    image: "/Zesto.webp",
    featured: true,
    bg: "from-yellow-200 to-yellow-400",
  },
  {
    title: "Ghar – Tenant App",
    description: "A rental and tenant management mobile application. Enables move-in formalities, online rent payments, rent receipts, maintenance complaint tracking, and hassle-free move-out processes.",
    tags: ["React Native", "Redux", "REST API", "Secure Payments"],
    link: "https://play.google.com/store/apps/details?id=com.kipinn.ghar&hl=en_IN",
    type: "mobile",
    image: "/Ghar.jpeg",
    featured: true,
    bg: "from-blue-200 to-blue-400",
  },
  {
    title: "NNS Commodity News",
    description: "A cross-platform commodity trading mobile application. Provides real-time commodity prices, future quotes, market analysis, buy-sell tips, mandi arrivals, and stock updates.",
    tags: ["React Native", "Redux", "REST API", "Real-time Data"],
    link: "https://play.google.com/store/apps/details?id=com.ally.nnsapp&hl=en_IN",
    type: "mobile",
    image: "/NNS.webp",
    bg: "from-purple-200 to-purple-400",

  },
  {
  title: "Paras TV – Jain Spiritual Streaming App",
  description: "A live streaming mobile application for Jain spiritual content. Streams Paras TV channel globally, promoting Jain philosophy, darshan, and a peaceful way of life. Features include live TV streaming and religious content access for the Jain community.",
  tags: ["React Native", "Live Streaming", "REST API", "Media Player"],
  link: "https://play.google.com/store/apps/details?id=com.live.parastv&hl=en_IN",
  type: "mobile",
  image: "/paras.webp", 
  bg: "from-green-200 to-green-400",
},
{
  title: "Kipinn – Tenant Management App",
  description: "An all-in-one rental management mobile application designed for tenants. Simplifies the renting experience with easy move-in processes, digital documentation, rent management, and seamless communication.",
  tags: ["React Native", "Redux", "REST API", "User Experience"],
  link: "https://play.google.com/store/apps/details?id=com.kipinn.tenant&hl=en_IN",
  type: "mobile",
  image: "/kipinn.jpeg", 
  bg: "from-indigo-200 to-indigo-400",
  featured: true,
}
,
  {
    title: "OxoStay – Co-Living Platform",
    description: "A property listing and rental management web platform connecting tenants with furnished PG and co-living spaces. Includes amenities, pricing, reviews, e-KYC, and complaint tracking.",
    tags: ["React", "Tailwind CSS", "JavaScript", "REST API"],
    link: "https://oxostay.com/",
    type: "web",
    image: "/logo.png",
  },
  {
    title: "Atharv – Property Management Platform",
    description: "A modern rental and property management web platform designed to simplify accommodation discovery and tenant services with responsive user interface.",
    tags: ["React", "Tailwind CSS", "JavaScript", "REST API"],
    link: "https://atharv.watchmyproduct.com/",
    type: "web",
    image: "/atharv.webp",
    bg: "from-orange-200 to-orange-400",
  },
  {
  title: "BookMyGhar – Rental Booking Platform",
  description: "A modern property rental web platform that enables users to discover, compare, and book rental homes بسهولة. Provides detailed property listings, pricing, and a seamless booking experience for tenants.",
  tags: ["React", "Tailwind CSS", "JavaScript", "REST API"],
  link: "https://bookmyghar.co.in/",
  type: "web",
  image: "/Ghar.jpeg", // image add kar lena
  bg: "from-teal-200 to-teal-400",
}

];

const mobileProjects = projects.filter(p => p.type === "mobile");
const webProjects = projects.filter(p => p.type === "web");

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-card/30 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <Smartphone className="w-6 h-6 text-primary" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Featured Work</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Mobile & Web <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Projects</span>
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl">
            Showcasing my expertise in React Native mobile development and modern web technologies. These projects demonstrate my ability to create engaging, user-centric experiences.
          </p>
        </motion.div>

        {/* Mobile Projects Section */}
        <div className="mb-24">
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-2xl font-bold mb-8 flex items-center gap-2"
          >
            <Smartphone className="w-5 h-5 text-primary" />
            Mobile Applications
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mobileProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="group relative bg-card border border-border/60 rounded-xl overflow-hidden hover:border-primary/40 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10"
              >
                {/* Featured Badge */}
                {project.featured && (
                  <div className="absolute top-4 right-4 z-20">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="flex items-center gap-1 px-3 py-1 bg-primary/20 border border-primary/40 rounded-full"
                    >
                      <Star className="w-3 h-3 text-primary fill-primary" />
                      <span className="text-xs font-semibold text-primary">Featured</span>
                    </motion.div>
                  </div>
                )}

                {/* Project Image */}
                <div className="h-56 bg-white flex items-center justify-center p-6">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>


                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>

                  <p className="text-foreground/70 text-sm mb-4 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-primary/15 text-primary/80 rounded-full text-xs font-medium border border-primary/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <motion.a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:bg-primary/90 transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View App
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Web Projects Section */}
        <div>
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-2xl font-bold mb-8 flex items-center gap-2"
          >
            <Globe className="w-5 h-5 text-accent" />
            Web Projects
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {webProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="group bg-card border border-border/60 rounded-xl overflow-hidden hover:border-accent/40 transition-all duration-300 hover:shadow-xl hover:shadow-accent/10"
              >
                {/* Project Image */}
                <div className="h-48 bg-gradient-to-br from-accent/20 to-primary/20 relative overflow-hidden flex items-center justify-center">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = "none";
                    }}
                  />
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold mb-2 group-hover:text-accent transition-colors duration-300">
                    {project.title}
                  </h3>

                  <p className="text-foreground/70 text-sm mb-4 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-accent/15 text-accent/80 rounded-full text-xs font-medium border border-accent/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Button */}
                  <motion.a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-center gap-2 w-full px-4 py-2 bg-accent/20 text-accent rounded-lg text-sm font-semibold hover:bg-accent/30 border border-accent/30 transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Visit Website
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-20 pt-12 border-t border-border/40"
        >
          <p className="text-foreground/70 mb-6 text-lg">Explore more projects on GitHub</p>
          <motion.a
            href="https://github.com/piyushyadav17"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-3 border border-primary/40 text-primary rounded-lg font-semibold hover:bg-primary/10 transition-all"
          >
            <Github className="w-5 h-5" />
            Visit GitHub Profile
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
