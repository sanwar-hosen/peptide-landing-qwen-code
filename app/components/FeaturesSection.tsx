"use client";

import { motion } from "framer-motion";
import { Shield, Microscope, FileCheck, Truck, RefreshCcw, Headphones, FlaskConical, Award, Heart, Zap, Brain, Activity } from "lucide-react";
import { useState } from "react";

// Features Section
const features = [
  { icon: Shield, title: "Lab Verified", desc: "Every batch independently tested for purity and potency" },
  { icon: Microscope, title: "99%+ Purity", desc: "HPLC verified purity levels exceeding industry standards" },
  { icon: FileCheck, title: "COA Available", desc: "Full Certificate of Analysis with every order" },
  { icon: Truck, title: "Fast Shipping", desc: "Same-day dispatch, free shipping on orders over $100" },
  { icon: RefreshCcw, title: "Easy Returns", desc: "30-day satisfaction guarantee, no questions asked" },
  { icon: Headphones, title: "Expert Support", desc: "PhD-level team available to answer your questions" },
];

function FeatureCard({ icon: Icon, title, desc, index }: { icon: any; title: string; desc: string; index: number }) {
  return (
    <motion.div
      className="group relative p-6 rounded-2xl bg-surface border border-surface-3 hover:border-primary/30 transition-all duration-500"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -5 }}
    >
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:from-primary/30 group-hover:to-accent/30 transition-colors">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-text-muted leading-relaxed">{desc}</p>
    </motion.div>
  );
}

export default function FeaturesSection() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-2 border border-surface-3 mb-6">
            <Award className="w-4 h-4 text-gold" />
            <span className="text-sm text-text-muted">Why Choose PepZen</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Verified <span className="gradient-text">Purity</span> & Potency
          </h2>
          <p className="text-text-muted max-w-2xl mx-auto">
            Every vial undergoes rigorous third-party testing. We believe in transparency, not marketing.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} {...feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
