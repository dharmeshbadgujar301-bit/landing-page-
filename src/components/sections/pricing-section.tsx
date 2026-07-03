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

const plans = [
  {
    name: "Starter",
    price: "Free",
    description: "Perfect for individuals and side projects.",
    features: ["1 Project", "Basic Analytics", "Community Support", "1GB Storage"],
    popular: false,
    buttonText: "Get Started"
  },
  {
    name: "Pro",
    price: "$29",
    period: "/mo",
    description: "Ideal for growing teams and businesses.",
    features: ["Unlimited Projects", "Advanced Analytics", "Priority Support", "100GB Storage", "Custom Domains"],
    popular: true,
    buttonText: "Start Free Trial"
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large scale organizations.",
    features: ["Everything in Pro", "SSO Authentication", "24/7 Phone Support", "Unlimited Storage", "Dedicated Success Manager"],
    popular: false,
    buttonText: "Contact Sales"
  }
];

export function PricingSection() {
  return (
    <section id="pricing" className="max-w-6xl mx-auto px-6 py-24 border-t border-slate-100 dark:border-slate-800">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUpVariant}
        className="text-center mb-16"
      >
        <h2 className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400 mb-3">Pricing</h2>
        <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">
          Simple, transparent pricing
        </h3>
      </motion.div>

      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center"
      >
        {plans.map((plan, i) => (
          <motion.div 
            key={i} 
            variants={fadeUpVariant} 
            className={`relative p-8 rounded-3xl bg-white dark:bg-slate-900 border ${plan.popular ? 'border-violet-500 shadow-xl shadow-violet-500/10' : 'border-slate-200 dark:border-slate-700 shadow-sm'} transition-all`}
          >
            {plan.popular && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1 bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs font-bold uppercase tracking-widest rounded-full">
                Most Popular
              </div>
            )}
            
            <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{plan.name}</h4>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-4xl font-black text-slate-900 dark:text-white">{plan.price}</span>
              {plan.period && <span className="text-slate-500 dark:text-slate-400 font-medium">{plan.period}</span>}
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-8">{plan.description}</p>
            
            <button className={`w-full py-3 px-4 rounded-xl font-semibold transition-all mb-8 ${plan.popular ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100' : 'bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700'}`}>
              {plan.buttonText}
            </button>
            
            <div className="space-y-4">
              {plan.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className={`w-5 h-5 ${plan.popular ? 'text-violet-500' : 'text-slate-400 dark:text-slate-500'}`} />
                  <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
