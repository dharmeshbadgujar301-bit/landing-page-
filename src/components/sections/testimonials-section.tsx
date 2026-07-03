"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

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

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "CEO at TechFlow",
    content: "This platform has completely transformed how our team operates. The speed and design are simply unmatched.",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d"
  },
  {
    name: "Michael Chen",
    role: "Lead Developer",
    content: "I've tried dozens of similar tools, but this is the first one that actually feels built for modern workflows.",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704c"
  },
  {
    name: "Emily Rodriguez",
    role: "Product Manager",
    content: "The attention to detail in the UI is incredible. Our user engagement skyrocketed after the redesign.",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704b"
  }
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="max-w-6xl mx-auto px-6 py-24 border-t border-slate-100 dark:border-slate-800">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUpVariant}
        className="text-center mb-16"
      >
        <h2 className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400 mb-3">Testimonials</h2>
        <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
          Loved by builders everywhere
        </h3>
      </motion.div>

      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {testimonials.map((t, i) => (
          <motion.div key={i} variants={fadeUpVariant} className="relative p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all group">
            <Quote className="absolute top-8 right-8 w-12 h-12 text-slate-100 dark:text-slate-800 -z-10 group-hover:text-violet-100 dark:group-hover:text-violet-900/30 transition-colors" />
            <p className="text-slate-700 dark:text-slate-300 mb-8 relative z-10 font-medium leading-relaxed">
              "{t.content}"
            </p>
            <div className="flex items-center gap-4 mt-auto">
              <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border-2 border-white dark:border-slate-800 shadow-sm" />
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">{t.name}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
