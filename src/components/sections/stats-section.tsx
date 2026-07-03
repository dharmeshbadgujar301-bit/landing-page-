"use client";

import { motion } from "framer-motion";
import { Users, Code2, Globe2, Zap } from "lucide-react";

const fadeUpVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
} as const;

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const stats = [
  { id: 1, label: "Active Users", value: "10K+", icon: Users, color: "text-blue-500" },
  { id: 2, label: "Projects Delivered", value: "500+", icon: Code2, color: "text-violet-500" },
  { id: 3, label: "Global Reach", value: "120+", icon: Globe2, color: "text-teal-500" },
  { id: 4, label: "Uptime", value: "99.9%", icon: Zap, color: "text-amber-500" },
];

export function StatsSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24 border-t border-slate-100 dark:border-slate-800">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
      >
        {stats.map((stat) => (
          <motion.div key={stat.id} variants={fadeUpVariant} className="flex flex-col items-center text-center group">
            <div className={`p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 mb-4 group-hover:scale-110 transition-transform duration-300 ${stat.color}`}>
              <stat.icon className="w-8 h-8" />
            </div>
            <h4 className="text-4xl font-black text-slate-900 dark:text-white mb-2 tracking-tight">
              {stat.value}
            </h4>
            <p className="text-slate-600 dark:text-slate-400 font-medium text-sm uppercase tracking-wider">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
