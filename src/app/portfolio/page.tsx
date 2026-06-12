'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, Code, Cpu, ArrowUpRight, 
  Mail, Send, CheckCircle, Download, FileText, Menu, X, ExternalLink,
  Laptop, Server, Settings, Check
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function PortfolioPage() {
  const [activeSection, setActiveSection] = useState('hero');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleDownloadResume = () => {
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#a78bfa', '#3b82f6', '#14b8a6']
    });
    // Simulating resume download
    alert("Simulated Resume Download: Curriculam_Vitae_Senior_FullStack.pdf successfully downloaded!");
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    }, 1200);
  };

  const skills = {
    frontend: [
      { name: 'React / Next.js', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'Framer Motion & UX/UI', level: 85 },
    ],
    backend: [
      { name: 'Node.js / Express', level: 88 },
      { name: 'GraphQL & REST APIs', level: 90 },
      { name: 'PostgreSQL / MongoDB', level: 85 },
      { name: 'Redis & Caching', level: 75 },
    ],
    tools: [
      { name: 'Git & GitHub Actions', level: 92 },
      { name: 'Docker / Kubernetes', level: 80 },
      { name: 'AWS (S3, EC2, Lambda)', level: 85 },
      { name: 'Vercel / Netlify Deploy', level: 95 },
    ]
  };

  const projects = [
    {
      title: "Synthetix AI - SaaS Dashboard",
      description: "A state-of-the-art SaaS analytics dashboard leveraging generative AI to perform real-time predictive marketing analysis. Includes fully customizable drag-and-drop widgets, multi-tenant databases, and sub-second rendering pipelines.",
      challenge: "Processing high-frequency stream datasets client-side without degrading UI responsiveness.",
      solution: "Implemented Web Workers for off-threaded numerical parsing and Recharts with incremental updates.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Recharts", "OpenAI API"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      demoLink: "#",
      githubLink: "#"
    },
    {
      title: "Chronos - Real-time Collaborative Board",
      description: "A visually rich project management workspace featuring multi-user live cursors, editable canvas elements, global state sync, and inline messaging integrations.",
      challenge: "Handling concurrent conflicts and latency-sensitive coordinate sync for more than 50 active users.",
      solution: "Developed an architectural pipeline using CRDTs via Yjs paired with low-latency WebSocket rooms.",
      tags: ["React", "Node.js", "WebSockets", "Tailwind CSS", "MongoDB"],
      image: "https://images.unsplash.com/photo-1540747737956-3787217856d5?auto=format&fit=crop&w=800&q=80",
      demoLink: "#",
      githubLink: "#"
    },
    {
      title: "Etheria - Decoupled Headless Storefront",
      description: "An ultra-fast, visually polished commerce engine built with headless architecture, dynamic localization, unified checkout API hooks, and instant static generation.",
      challenge: "Optimizing Web Vitals and achieving a perfect 100/100 Lighthouse performance rating.",
      solution: "Leveraged Next.js Static Site Generation with incremental regeneration and optimized image pipelines.",
      tags: ["Next.js", "GraphQL", "Shopify Engine", "Tailwind CSS", "Stripe API"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      demoLink: "#",
      githubLink: "#"
    }
  ];

  const timeline = [
    {
      role: "Lead Full-Stack Engineer",
      company: "Aether Technologies",
      duration: "2024 - Present",
      description: "Spearheading design system refactoring and leading a team of 6 engineers. Improved website loading speeds by 42% and increased product activation rates by 18% through key UX redesigns.",
      logo: "🌌"
    },
    {
      role: "Senior Frontend Developer",
      company: "Novasphere Systems",
      duration: "2022 - 2024",
      description: "Designed core layout interfaces and collaborative state logic. Authored and published an in-house React component library utilized across 4 enterprise business lines.",
      logo: "🪐"
    },
    {
      role: "Software Engineer",
      company: "PixelCraft Agency",
      duration: "2020 - 2022",
      description: "Developed and shipped 25+ pixel-perfect promotional websites and responsive commerce solutions. Maintained client integrations and optimized serverless API runtimes.",
      logo: "👾"
    }
  ];

  return (
    <div className="min-h-screen bg-[#07080b] text-neutral-200 overflow-x-hidden relative font-sans">
      
      {/* Background Gradient Orbs */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute top-[40%] right-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[130px] pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] left-[10%] w-[500px] h-[500px] bg-teal-600/10 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Header / Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-neutral-900/60 bg-[#07080b]/70 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            
            {/* Logo */}
            <Link href="/portfolio" className="flex items-center gap-2 text-lg font-bold text-white tracking-tight">
              <span className="h-8 w-8 rounded-lg bg-gradient-to-tr from-violet-600 to-blue-500 flex items-center justify-center text-white font-black text-sm">
                G
              </span>
              <span className="font-extrabold tracking-tight">
                Gagan<span className="bg-gradient-to-r from-violet-400 to-teal-400 bg-clip-text text-transparent">.dev</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm font-medium text-neutral-400 hover:text-white transition-colors duration-200"
                >
                  {item}
                </a>
              ))}
            </nav>

            {/* CTA & Theme Context */}
            <div className="hidden md:flex items-center gap-4">
              <button
                onClick={handleDownloadResume}
                className="flex items-center gap-2 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 hover:bg-neutral-800 hover:text-white px-4 py-2 text-xs font-semibold transition-all duration-300 cursor-pointer shadow-lg hover:shadow-violet-600/10"
              >
                <Download className="h-3.5 w-3.5" />
                Download CV
              </button>
              <a
                href="#contact"
                className="rounded-xl bg-gradient-to-r from-violet-600 to-blue-500 hover:from-violet-500 hover:to-blue-400 text-white px-4 py-2 text-xs font-bold transition-all duration-300 shadow-lg shadow-violet-500/20 hover:shadow-violet-500/30"
              >
                Let's Talk
              </a>
            </div>

            {/* Mobile Menu Icon */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="rounded-lg p-2 text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="border-b border-neutral-900 bg-[#07080b] px-4 py-4 md:hidden"
            >
              <div className="flex flex-col gap-4">
                {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-base font-semibold text-neutral-400 hover:text-white"
                  >
                    {item}
                  </a>
                ))}
                <div className="flex flex-col gap-2 pt-2 border-t border-neutral-900">
                  <button
                    onClick={() => { handleDownloadResume(); setIsMenuOpen(false); }}
                    className="flex items-center justify-center gap-2 rounded-xl bg-neutral-900 border border-neutral-800 py-2.5 text-sm font-semibold text-neutral-300"
                  >
                    <Download className="h-4 w-4" />
                    Download CV
                  </button>
                  <a
                    href="#contact"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-blue-500 py-2.5 text-sm font-bold text-white"
                  >
                    Let's Talk
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Container */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-32 relative z-10">
        
        {/* 1. Hero Section */}
        <section id="hero" className="min-h-[75vh] flex flex-col justify-center items-center text-center relative py-12 md:py-20">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] bg-gradient-to-tr from-violet-600 to-blue-500 rounded-full blur-[140px] opacity-20 animate-pulse" />
          </div>
          
          <div className="space-y-6 max-w-4xl">
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full bg-violet-500/10 border border-violet-500/20 px-4 py-1.5 text-xs font-semibold text-violet-400"
            >
              <Sparkles className="h-3.5 w-3.5 text-violet-400" />
              Available for Freelance & Full-time Roles
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl font-extrabold tracking-tight text-white sm:text-7xl lg:text-8xl"
            >
              Building digital products that <br />
              <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-teal-400 bg-clip-text text-transparent">
                scale beautifully.
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg text-neutral-400 max-w-2xl mx-auto leading-relaxed"
            >
              Hi, I'm Gagan. A Senior Full-Stack Engineer specializing in high-performance web systems, gorgeous user interfaces, and custom cloud-native deployments.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap justify-center gap-4 pt-4"
            >
              <a
                href="#projects"
                className="group flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-black hover:bg-neutral-100 transition-all shadow-xl shadow-white/5"
              >
                View Selected Work
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="flex items-center gap-2 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-neutral-700 px-6 py-3.5 text-sm font-bold text-neutral-300 hover:text-white transition-all"
              >
                Get in Touch
              </a>
            </motion.div>
          </div>
        </section>

        {/* 2. About Me Section */}
        <section id="about" className="scroll-mt-20">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            
            {/* Image/Visual container */}
            <motion.div 
              whileInView={{ opacity: 1, scale: 1 }}
              initial={{ opacity: 0, scale: 0.95 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative mx-auto max-w-[320px] aspect-square rounded-3xl overflow-hidden border border-neutral-800 bg-[#0e0f14]/80 p-3 shadow-2xl group">
                <div className="absolute inset-0 bg-gradient-to-tr from-violet-600/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="w-full h-full rounded-2xl bg-neutral-950 flex flex-col items-center justify-center border border-neutral-900 relative overflow-hidden">
                  <div className="absolute w-[200px] h-[200px] bg-violet-600/30 rounded-full blur-[40px] opacity-40 pointer-events-none" />
                  <Code className="h-16 w-16 text-violet-400 mb-2 relative z-10" />
                  <span className="font-extrabold text-white text-xl relative z-10">&lt;Gagan /&gt;</span>
                  <span className="text-xs text-neutral-500 mt-1 relative z-10">Software Architect</span>
                </div>
              </div>
              
              {/* Floating badges */}
              <div className="absolute -top-4 -right-2 bg-neutral-900/95 border border-neutral-800/80 rounded-2xl p-3 shadow-xl backdrop-blur-md">
                <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Experience</p>
                <p className="text-lg font-black text-white">6+ Years</p>
              </div>
              <div className="absolute -bottom-4 -left-2 bg-neutral-900/95 border border-neutral-800/80 rounded-2xl p-3 shadow-xl backdrop-blur-md">
                <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Completed Projects</p>
                <p className="text-lg font-black text-white">40+ Shipped</p>
              </div>
            </motion.div>

            {/* Content container */}
            <motion.div 
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 30 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              <h2 className="text-xs font-bold uppercase tracking-widest text-violet-400">About Me</h2>
              <h3 className="text-3xl font-extrabold text-white md:text-4xl leading-tight">
                Crafting robust software with a focus on visual performance
              </h3>
              <p className="text-neutral-400 leading-relaxed text-base">
                I'm a solution-oriented engineer with a deep passion for writing clean, structured, and modular code. Over the past six years, I have collaborated with early-stage startups and global brands to design and implement robust architectures capable of driving millions of monthly requests.
              </p>
              <p className="text-neutral-400 leading-relaxed text-base">
                My approach is centered on high visual quality and technical excellence. I believe interfaces should feel alive, performant, and intuitive, while backend layers remain highly scalable and easily maintainable.
              </p>
              <div className="flex gap-6 pt-2">
                <div>
                  <h4 className="text-xl font-bold text-white">99%</h4>
                  <p className="text-xs text-neutral-500">Client Satisfaction</p>
                </div>
                <div className="border-l border-neutral-800 pl-6">
                  <h4 className="text-xl font-bold text-white">24/7</h4>
                  <p className="text-xs text-neutral-500">System Monitoring & Support</p>
                </div>
              </div>
            </motion.div>

          </div>
        </section>

        {/* 3. Skills Section */}
        <section id="skills" className="scroll-mt-20 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-blue-400">Tech Stack</h2>
            <h3 className="text-3xl font-bold text-white md:text-4xl">Comprehensive Expertise</h3>
            <p className="text-neutral-400">
              A curated suite of modern technologies and tools engineered to build production-grade web systems.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            
            {/* Frontend Card */}
            <motion.div 
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-neutral-900 bg-[#0e0f14]/80 p-6 space-y-6 shadow-xl backdrop-blur-sm"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-violet-500/10 flex items-center justify-center text-violet-400">
                  <Laptop className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-white text-base">Frontend Dev</h4>
                  <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Interfaces & UX</p>
                </div>
              </div>
              <div className="space-y-4">
                {skills.frontend.map((item, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-neutral-300">{item.name}</span>
                      <span className="text-violet-400">{item.level}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-neutral-900 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-violet-600 to-blue-500 rounded-full" style={{ width: `${item.level}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Backend Card */}
            <motion.div 
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-2xl border border-neutral-900 bg-[#0e0f14]/80 p-6 space-y-6 shadow-xl backdrop-blur-sm"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                  <Server className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-white text-base">Backend Dev</h4>
                  <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">APIs & Architecture</p>
                </div>
              </div>
              <div className="space-y-4">
                {skills.backend.map((item, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-neutral-300">{item.name}</span>
                      <span className="text-blue-400">{item.level}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-neutral-900 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-blue-600 to-teal-500 rounded-full" style={{ width: `${item.level}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Tools/Ops Card */}
            <motion.div 
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="rounded-2xl border border-neutral-900 bg-[#0e0f14]/80 p-6 space-y-6 shadow-xl backdrop-blur-sm"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-400">
                  <Settings className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-white text-base">DevOps & Cloud</h4>
                  <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">Pipelines & Infrastructure</p>
                </div>
              </div>
              <div className="space-y-4">
                {skills.tools.map((item, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-neutral-300">{item.name}</span>
                      <span className="text-teal-400">{item.level}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-neutral-900 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-teal-600 to-violet-500 rounded-full" style={{ width: `${item.level}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>
        </section>

        {/* 4. Projects Section */}
        <section id="projects" className="scroll-mt-20 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-widest text-teal-400">Selected Work</h2>
              <h3 className="text-3xl font-bold text-white md:text-4xl">Interactive Case Studies</h3>
            </div>
            <p className="text-neutral-400 max-w-sm">
              Discover real-world solutions designed to address scalability challenges, load times, and interface state sync.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, idx) => (
              <motion.div 
                key={idx}
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 30 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group rounded-3xl border border-neutral-900 bg-[#0c0e12] overflow-hidden flex flex-col justify-between hover:border-violet-500/20 transition-all duration-300 hover:shadow-xl hover:shadow-violet-600/5 relative"
              >
                {/* Visual Header */}
                <div className="relative aspect-video w-full overflow-hidden bg-neutral-950">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="object-cover w-full h-full opacity-60 group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0e12] to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h4 className="text-lg font-extrabold text-white group-hover:text-violet-400 transition-colors">
                      {project.title}
                    </h4>
                    <p className="text-xs text-neutral-400 line-clamp-3">
                      {project.description}
                    </p>
                    <div className="border-t border-neutral-900/60 pt-3 mt-3 text-[11px] text-neutral-400 space-y-1">
                      <p><span className="text-violet-400 font-bold">Challenge: </span>{project.challenge}</p>
                      <p><span className="text-teal-400 font-bold">Solution: </span>{project.solution}</p>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="text-[10px] bg-neutral-900 border border-neutral-800 text-neutral-400 px-2 py-0.5 rounded-md font-semibold">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center justify-between pt-4 border-t border-neutral-900/60">
                    <a 
                      href={project.githubLink}
                      className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-white transition-colors"
                    >
                      <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                      </svg>
                      Repository
                    </a>
                    <a 
                      href={project.demoLink}
                      className="inline-flex items-center gap-1.5 text-xs text-teal-400 font-semibold hover:text-teal-300 transition-colors"
                    >
                      Live Demo
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 5. Experience / Timeline Section */}
        <section id="experience" className="scroll-mt-20 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-violet-400">Milestones</h2>
            <h3 className="text-3xl font-bold text-white md:text-4xl">Career Journey</h3>
            <p className="text-neutral-400">
              A timeline tracking technical roles, team achievements, and structural initiatives.
            </p>
          </div>

          <div className="relative max-w-3xl mx-auto pl-6 border-l-2 border-neutral-900 space-y-12">
            {timeline.map((item, idx) => (
              <motion.div 
                key={idx}
                whileInView={{ opacity: 1, x: 0 }}
                initial={{ opacity: 0, x: -20 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative space-y-2"
              >
                {/* Timeline Dot Icon */}
                <div className="absolute -left-[35px] top-0.5 h-6 w-6 rounded-full bg-[#07080b] border-2 border-violet-500 flex items-center justify-center text-xs shadow-lg">
                  {item.logo}
                </div>
                
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <div>
                    <h4 className="text-lg font-bold text-white">{item.role}</h4>
                    <p className="text-xs text-violet-400 font-medium">{item.company}</p>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 bg-neutral-900 border border-neutral-800 px-2.5 py-1 rounded-full w-max">
                    {item.duration}
                  </span>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed pt-1">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 6. Contact Form Section */}
        <section id="contact" className="scroll-mt-20 max-w-4xl mx-auto">
          <div className="grid gap-12 lg:grid-cols-12 items-start rounded-3xl border border-neutral-900 bg-[#0b0c10]/90 p-8 shadow-2xl relative overflow-hidden backdrop-blur-md">
            
            {/* Visual background elements */}
            <div className="absolute inset-0 bg-gradient-to-tr from-violet-600/5 via-transparent to-transparent pointer-events-none" />

            <div className="lg:col-span-5 space-y-6 relative z-10">
              <h2 className="text-xs font-bold uppercase tracking-widest text-teal-400">Collaboration</h2>
              <h3 className="text-3xl font-extrabold text-white">Let's build something grand.</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Have an exciting project, open role, or contract proposal? Fill out the form or reach out directly on professional socials.
              </p>
              
              <div className="space-y-4 pt-4">
                <a 
                  href="mailto:gagan@example.com"
                  className="flex items-center gap-3 text-xs text-neutral-400 hover:text-white transition-colors"
                >
                  <div className="h-8 w-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center">
                    <Mail className="h-4 w-4 text-violet-400" />
                  </div>
                  gagan@example.com
                </a>
                <a 
                  href="https://linkedin.com"
                  target="_blank"
                  className="flex items-center gap-3 text-xs text-neutral-400 hover:text-white transition-colors"
                >
                  <div className="h-8 w-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center">
                    <svg className="h-4 w-4 text-violet-400 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                    </svg>
                  </div>
                  linkedin.com/in/gagan
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 relative z-10">
              <AnimatePresence mode="wait">
                {!formSubmitted ? (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleContactSubmit}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2">Name</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="John Doe" 
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-violet-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2">Email Address</label>
                      <input 
                        type="email" 
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="john@example.com" 
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-violet-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2">Message</label>
                      <textarea 
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        placeholder="Tell me about your product guidelines or roadmap..." 
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-violet-500 transition-colors resize-none"
                      />
                    </div>
                    
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-500 hover:from-violet-500 hover:to-blue-400 text-white font-bold py-3.5 text-xs cursor-pointer transition-all shadow-lg shadow-violet-500/20 disabled:opacity-50"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center py-12 space-y-4"
                  >
                    <div className="h-12 w-12 rounded-full bg-teal-500/10 flex items-center justify-center text-teal-400">
                      <CheckCircle className="h-8 w-8" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white">Message Sent Successfully!</h4>
                      <p className="text-xs text-neutral-400 mt-2">
                        Thank you for reaching out, {formData.name}. I'll read and respond to your message shortly.
                      </p>
                    </div>
                    <button 
                      onClick={() => { setFormSubmitted(false); setFormData({ name: '', email: '', message: '' }); }}
                      className="text-xs text-violet-400 font-bold hover:underline"
                    >
                      Send another message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-950 bg-[#050608] py-8 mt-24 text-center text-xs text-neutral-600">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p className="font-extrabold text-neutral-400">Gagan &copy; {new Date().getFullYear()}</p>
          <p>Handcrafted with React, Next.js, Framer Motion, and Tailwind CSS.</p>
        </div>
      </footer>

    </div>
  );
}
