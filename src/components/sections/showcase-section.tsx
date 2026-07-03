"use client";

import { motion } from "framer-motion";
import { CheckCircle2, BarChart3, Users, Calendar, LayoutDashboard } from "lucide-react";

const fadeUpVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
} as const;

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const features = [
  "Student Management",
  "Staff & HR Management",
  "Branch & Batch Management",
  "Attendance Tracking",
  "Fees & Collections",
  "Exams & Assessments",
  "Announcements & Notifications",
  "Live Classes",
  "Website Manager",
  "Study Materials & E-Content"
];

export function ShowcaseSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24 border-t border-slate-100 dark:border-slate-800 overflow-hidden">
      <div className="flex flex-col lg:flex-row gap-16 items-center">
        
        {/* Left Side: Graphic / UI Mockup */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariant}
          className="w-full lg:w-1/2 relative"
        >
          {/* Abstract colorful background blobs */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-fuchsia-200/50 via-violet-200/50 to-emerald-200/50 dark:from-fuchsia-900/30 dark:via-violet-900/30 dark:to-emerald-900/30 blur-3xl rounded-full -z-10" />

          <div className="relative w-full aspect-square md:aspect-[4/3] rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl shadow-slate-200/50 dark:shadow-black/50 overflow-hidden flex flex-col">
            {/* Mockup Header */}
            <div className="h-12 border-b border-slate-100 dark:border-slate-800 flex items-center px-4 gap-2 bg-slate-50 dark:bg-slate-950/50">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
            </div>
            
            {/* Mockup Body */}
            <div className="flex-1 flex bg-slate-50/50 dark:bg-slate-900/50 p-4 gap-4">
              {/* Sidebar */}
              <div className="w-1/4 hidden sm:flex flex-col gap-3">
                <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded-lg w-full mb-4" />
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-3/4" />
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-full" />
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-5/6" />
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-full" />
              </div>
              
              {/* Main Content */}
              <div className="flex-1 flex flex-col gap-4">
                {/* Top widgets */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="h-20 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 p-3 flex flex-col justify-between">
                    <Users className="w-5 h-5 text-violet-500" />
                    <div className="h-3 w-1/2 bg-slate-200 dark:bg-slate-600 rounded" />
                  </div>
                  <div className="h-20 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 p-3 flex flex-col justify-between">
                    <BarChart3 className="w-5 h-5 text-emerald-500" />
                    <div className="h-3 w-1/2 bg-slate-200 dark:bg-slate-600 rounded" />
                  </div>
                  <div className="h-20 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 p-3 flex flex-col justify-between">
                    <Calendar className="w-5 h-5 text-amber-500" />
                    <div className="h-3 w-1/2 bg-slate-200 dark:bg-slate-600 rounded" />
                  </div>
                </div>
                {/* Main chart area */}
                <div className="flex-1 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 p-4 flex flex-col gap-3">
                  <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/4 mb-2" />
                  <div className="flex-1 flex items-end gap-2">
                    {[40, 70, 45, 90, 60, 80, 50].map((height, i) => (
                      <div key={i} className="flex-1 bg-violet-100 dark:bg-violet-900/40 rounded-t-sm" style={{ height: `${height}%` }}>
                        <div className="w-full bg-violet-500 rounded-t-sm transition-all duration-1000" style={{ height: '0%', animation: `growUp 1.5s ease-out forwards ${i * 0.1}s` }} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Badges */}
          <motion.div 
            animate={{ y: [0, -10, 0] }} 
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -left-6 md:top-10 md:-left-10 px-4 py-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-xl border border-slate-200 dark:border-slate-700 shadow-xl flex items-center gap-2"
          >
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="font-semibold text-sm text-slate-800 dark:text-slate-200">Automate</span>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 10, 0] }} 
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-10 -right-4 md:bottom-20 md:-right-10 px-4 py-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-xl border border-slate-200 dark:border-slate-700 shadow-xl flex items-center gap-2"
          >
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="font-semibold text-sm text-slate-800 dark:text-slate-200">Audit</span>
          </motion.div>

          <motion.div 
            animate={{ y: [0, -8, 0] }} 
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute -bottom-6 left-1/4 px-4 py-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-xl border border-slate-200 dark:border-slate-700 shadow-xl flex items-center gap-2"
          >
            <div className="w-2 h-2 rounded-full bg-fuchsia-500" />
            <span className="font-semibold text-sm text-slate-800 dark:text-slate-200">Collaborate</span>
          </motion.div>

        </motion.div>

        {/* Right Side: Text & Features */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="w-full lg:w-1/2"
        >
          <motion.h4 variants={fadeUpVariant} className="text-sm font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-3">
            WHY MODERN INSTITUTES NEED ERP
          </motion.h4>
          <motion.h2 variants={fadeUpVariant} className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight tracking-tight">
            One Software for Complete Institute Operations
          </motion.h2>
          <motion.p variants={fadeUpVariant} className="text-lg text-slate-600 dark:text-slate-400 mb-8">
            Many institutions still struggle with:
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
            {features.map((feature, idx) => (
              <motion.div key={idx} variants={fadeUpVariant} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border border-transparent hover:border-slate-100 dark:hover:border-slate-800">
                <div className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <span className="font-medium text-slate-700 dark:text-slate-300 text-sm md:text-base">{feature}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes growUp {
          from { height: 0%; }
          to { height: 100%; }
        }
      `}} />
    </section>
  );
}
