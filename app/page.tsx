"use client"

import { motion } from "framer-motion"
import { ArrowRight, Code2, Zap, Layers } from "lucide-react"
import Link from "next/link"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
}

const techStack = [
  { name: "HTML5", icon: "📄", color: "from-orange-400 to-orange-600", desc: "Markup" },
  { name: "CSS3", icon: "🎨", color: "from-blue-400 to-blue-600", desc: "Styling" },
  { name: "JavaScript", icon: "⚡", color: "from-yellow-400 to-yellow-600", desc: "Logic" },
  { name: "React", icon: "⚛️", color: "from-cyan-400 to-cyan-600", desc: "Framework" },
  { name: "TailwindCSS", icon: "🌊", color: "from-teal-400 to-teal-600", desc: "Utilities" },
  { name: "Framer Motion", icon: "✨", color: "from-purple-400 to-purple-600", desc: "Animation" },
]

const projectIdeas = [
  {
    title: "Chat App",
    description: "Real-time messaging interface with conversations and user profiles",
    icon: "💬",
  },
  {
    title: "E-commerce Store",
    description: "Product browsing, shopping cart, and checkout experience",
    icon: "🛍️",
  },
  {
    title: "To-Do List",
    description: "Task management with categories and progress tracking",
    icon: "✓",
  },
  {
    title: "Music Player",
    description: "Audio streaming interface with playlist management",
    icon: "🎵",
  },
  {
    title: "Task Manager",
    description: "Project organization with team collaboration features",
    icon: "📋",
  },
]

const implementationSteps = [
  "Design System Setup",
  "Component Architecture",
  "State Management",
  "API Integration",
  "Authentication",
  "Responsive Design",
  "Performance Optimization",
  "Testing & QA",
  "Deployment",
  "Monitoring",
]

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-sm">
              CA
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Chat App</h1>
              <p className="text-xs text-muted-foreground">Portfolio Project</p>
            </div>
          </div>
          <Link
            href="/chat"
            className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 font-medium text-sm shadow-lg hover:shadow-xl hover:scale-105"
          >
            View Demo
          </Link>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-20">
          {/* Hero Section */}
          <motion.section variants={itemVariants} className="text-center space-y-6">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-block"
            >
              <div className="px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium">
                ✨ Modern Mobile Application
              </div>
            </motion.div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground text-balance leading-tight">
              Beautiful Chat Application
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
              A beautifully designed, fully interactive chat application built with modern web technologies. Perfect for
              real-time messaging and user engagement.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Link
                href="/chat"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 font-medium shadow-lg hover:shadow-xl hover:scale-105"
              >
                Get Started <ArrowRight className="w-4 h-4" />
              </Link>
              <button className="px-6 py-3 rounded-lg border border-border hover:bg-muted transition-all duration-300 font-medium hover:border-primary">
                Explore Ideas
              </button>
            </div>
          </motion.section>

          {/* Tech Stack Section */}
          <motion.section variants={itemVariants} className="space-y-10">
            <div className="text-center space-y-3">
              <h3 className="text-3xl sm:text-4xl font-bold text-foreground flex items-center justify-center gap-2">
                <Code2 className="w-8 h-8 text-primary" />
                Tech Stack
              </h3>
              <p className="text-muted-foreground text-lg">Built with cutting-edge technologies</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {techStack.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.08, y: -8 }}
                  className="group"
                >
                  <div className="p-5 rounded-xl bg-card border border-border hover:border-primary transition-all duration-300 cursor-pointer shadow-sm hover:shadow-lg">
                    <div className="text-4xl mb-3 text-center group-hover:scale-125 transition-transform duration-300">
                      {tech.icon}
                    </div>
                    <p className="text-sm font-semibold text-center text-foreground group-hover:text-primary transition-colors">
                      {tech.name}
                    </p>
                    <p className="text-xs text-muted-foreground text-center mt-1">{tech.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Project Overview Section */}
          <motion.section variants={itemVariants} className="space-y-10">
            <div className="text-center space-y-3">
              <h3 className="text-3xl sm:text-4xl font-bold text-foreground flex items-center justify-center gap-2">
                <Layers className="w-8 h-8 text-primary" />
                Project Overview
              </h3>
              <p className="text-muted-foreground text-lg">What makes this project special</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "Responsive Design",
                  description: "Seamlessly adapts to all screen sizes from mobile to desktop",
                  icon: "📱",
                },
                {
                  title: "Smooth Animations",
                  description: "Delightful interactions powered by Framer Motion",
                  icon: "✨",
                },
                {
                  title: "Modern UI/UX",
                  description: "Clean, intuitive interface following design best practices",
                  icon: "🎯",
                },
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.15 }}
                  whileHover={{ y: -8 }}
                  className="p-6 rounded-xl bg-card border border-border hover:border-primary transition-all duration-300 shadow-sm hover:shadow-lg"
                >
                  <div className="text-5xl mb-4">{feature.icon}</div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Project Ideas Section */}
          <motion.section variants={itemVariants} className="space-y-10">
            <div className="text-center space-y-3">
              <h3 className="text-3xl sm:text-4xl font-bold text-foreground flex items-center justify-center gap-2">
                <Zap className="w-8 h-8 text-primary" />
                Project Ideas
              </h3>
              <p className="text-muted-foreground text-lg">Explore different application concepts</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projectIdeas.map((idea, index) => (
                <motion.div
                  key={idea.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -8 }}
                  className="p-6 rounded-xl bg-card border border-border hover:border-primary transition-all duration-300 cursor-pointer group shadow-sm hover:shadow-lg"
                >
                  <div className="text-5xl mb-4 group-hover:scale-125 transition-transform duration-300">
                    {idea.icon}
                  </div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">{idea.title}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">{idea.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Implementation Plan Section */}
          <motion.section variants={itemVariants} className="space-y-10">
            <div className="text-center space-y-3">
              <h3 className="text-3xl sm:text-4xl font-bold text-foreground">Implementation Plan</h3>
              <p className="text-muted-foreground text-lg">10-step development process</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {implementationSteps.map((step, index) => (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="relative group"
                >
                  <div className="p-5 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 hover:border-primary/50 transition-all duration-300 shadow-sm hover:shadow-md">
                    <div className="absolute -top-3 -left-3 w-7 h-7 rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground flex items-center justify-center text-xs font-bold shadow-lg">
                      {index + 1}
                    </div>
                    <p className="text-sm font-semibold text-foreground pt-2 group-hover:text-primary transition-colors">
                      {step}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* CTA Section */}
          <motion.section
            variants={itemVariants}
            className="rounded-xl bg-gradient-to-r from-primary/20 via-accent/10 to-primary/20 border border-primary/30 p-8 sm:p-12 text-center space-y-6 shadow-lg"
          >
            <h3 className="text-3xl sm:text-4xl font-bold text-foreground">Ready to Explore?</h3>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg leading-relaxed">
              Check out the live demo of the chat application and see all the features in action.
            </p>
            <Link
              href="/chat"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 font-medium shadow-lg hover:shadow-xl hover:scale-105"
            >
              View Live Demo <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.section>
        </motion.div>
      </main>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="border-t border-border mt-20 bg-card/30"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center space-y-4">
          <p className="text-muted-foreground text-sm">Built with React, TailwindCSS, and Framer Motion</p>
          <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
            <span>© 2025 Chat App Project</span>
            <span>•</span>
            <span>Portfolio Showcase</span>
          </div>
        </div>
      </motion.footer>
    </div>
  )
}
