"use client";

import { ArrowUpRight, Sparkles } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { motion, Variants } from "framer-motion";
import Link from "next/link";

// Section imports
import { StatsSection } from "@/components/sections/stats-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { PricingSection } from "@/components/sections/pricing-section";
import { FAQSection } from "@/components/sections/faq-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ShowcaseSection } from "@/components/sections/showcase-section";

const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 font-sans selection:bg-violet-200 selection:text-violet-900 dark:selection:bg-violet-900 dark:selection:text-violet-200 overflow-x-hidden transition-colors duration-300">
      {/* Glow Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl pointer-events-none" />

      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800 px-6 py-4 transition-colors duration-300">
        <div className="w-full flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="https://ik.imagekit.io/gnzjd77mb/2.png?updatedAt=1755682614417" 
              alt="Logo" 
              className="h-10 w-auto rounded object-contain" 
            />
          </div>
          <div className="hidden md:flex items-center gap-8 text-base font-medium text-slate-600 dark:text-slate-300">
            <a href="#features" className="hover:text-slate-900 dark:hover:text-white transition-colors">Features</a>
            <a href="#testimonials" className="hover:text-slate-900 dark:hover:text-white transition-colors">Testimonials</a>
            <a href="#pricing" className="hover:text-slate-900 dark:hover:text-white transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-slate-900 dark:hover:text-white transition-colors">FAQ</a>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link href="/login" className="px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors hidden sm:block">
              Log In
            </Link>
            <a href="#contact" className="px-4 py-2 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-semibold transition-all shadow-sm">
              Say Hello
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <motion.header 
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="max-w-6xl mx-auto px-6 pt-20 pb-20 flex flex-col items-center text-center relative"
      >
        <motion.div variants={fadeUpVariant} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-100 border border-violet-200 text-violet-700 text-xs font-semibold mb-10 animate-pulse">
          <Sparkles className="w-3.5 h-3.5" />
          Available for new opportunities
        </motion.div>

        <motion.h1 variants={fadeUpVariant} className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 max-w-4xl leading-tight text-slate-900 dark:text-white">
          Crafting digital experiences that <span className="bg-gradient-to-r from-violet-600 via-fuchsia-600 to-indigo-600 dark:from-violet-400 dark:via-fuchsia-400 dark:to-indigo-400 bg-clip-text text-transparent">inspire & connect</span>
        </motion.h1>
        
        <motion.p variants={fadeUpVariant} className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mb-10 leading-relaxed">
          Hi, I am <strong className="text-slate-900 dark:text-white font-semibold">Dharmesh</strong>. I build premium, fast, and interactive web applications using Next.js, TypeScript, and modern styling solutions.
        </motion.p>

        <motion.div variants={fadeUpVariant} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="#features" className="px-8 py-4 rounded-full bg-gradient-to-tr from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-semibold transition-all shadow-lg shadow-violet-500/25 flex items-center gap-2 group">
            Explore Features
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
          <a href="#contact" className="px-8 py-4 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold transition-all">
            Get in touch
          </a>
        </motion.div>
      </motion.header>

      {/* Advanced Sections */}
      <StatsSection />
      <ShowcaseSection />
      <FeaturesSection />
      

      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <ContactSection />
      
      {/* Simple Footer */}
      <footer className="max-w-6xl mx-auto px-6 pb-12 text-center">
        <div className="text-slate-500 dark:text-slate-400 text-xs pt-8 border-t border-slate-100 dark:border-slate-800">
          © {new Date().getFullYear()} Dharmesh Badgujar. Built beautifully using Next.js & Tailwind CSS.
        </div>
      </footer>
    </div>
  );
}
