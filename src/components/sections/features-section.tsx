"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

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
  {
    title: "Lightning Fast Performance",
    description: "Optimized for speed and efficiency to deliver the best user experience seamlessly."
  },
  {
    title: "Secure by Design",
    description: "Built with enterprise-grade security protocols to keep your data safe and sound."
  },
  {
    title: "Intuitive Dashboard",
    description: "Manage everything from a single, beautifully designed interface."
  },
  {
    title: "Real-time Analytics",
    description: "Track your progress and make data-driven decisions on the fly."
  },
  {
    title: "Seamless Integrations",
    description: "Connect your favorite tools and automate your workflow with ease."
  },
  {
    title: "24/7 Dedicated Support",
    description: "Our team is always here to help you succeed, day or night."
  }
];

export function FeaturesSection() {
  return (
    <section id="features" className="max-w-6xl mx-auto px-6 py-24 border-t border-slate-100 dark:border-slate-800">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUpVariant}
        className="text-center mb-16"
      >
        <h2 className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400 mb-3">Why Choose Us</h2>
        <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white max-w-2xl mx-auto">
          Everything you need to scale your business
        </h3>
      </motion.div>

      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {features.map((feature, idx) => (
          <motion.div key={idx} variants={fadeUpVariant} className="flex gap-4 p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:shadow-md transition-shadow">
            <CheckCircle2 className="w-6 h-6 text-violet-500 shrink-0" />
            <div>
              <h4 className="font-bold text-lg text-slate-900 dark:text-white mb-2">{feature.title}</h4>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{feature.description}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
