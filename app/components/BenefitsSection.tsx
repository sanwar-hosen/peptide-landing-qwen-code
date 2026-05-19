"use client";

import { motion } from "framer-motion";
import { FlaskConical, Heart, Zap, Brain, Activity } from "lucide-react";
import { VialSVG } from "./VialSVG";

const benefits = [
  { icon: Heart, title: "Tissue Repair", desc: "Accelerates healing of tendons, ligaments, and muscle tissue" },
  { icon: Zap, title: "Reduced Inflammation", desc: "Powerful anti-inflammatory properties throughout the body" },
  { icon: Brain, title: "Neuroprotection", desc: "Supports brain health and cognitive function recovery" },
  { icon: Activity, title: "Gut Health", desc: "Promotes intestinal healing and digestive wellness" },
];

export default function BenefitsSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-surface/50" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Vial */}
          <div className="relative flex items-center justify-center order-2 lg:order-1">
            <motion.div
              className="relative"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-80 bg-primary/10 rounded-full blur-3xl" />
              <VialSVG className="w-40 h-80 relative z-10" />
            </motion.div>
          </div>

          {/* Right - Benefits */}
          <div className="order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-2 border border-surface-3 mb-6">
                <FlaskConical className="w-4 h-4 text-primary" />
                <span className="text-sm text-text-muted">Product Details</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                BPC-<span className="gradient-text">157</span>
              </h2>
              <p className="text-text-muted text-lg mb-10 leading-relaxed">
                Body Protection Compound-157 is a synthetic peptide derived from a naturally occurring
                protein found in stomach acid. Research suggests it may support healing, reduce
                inflammation, and protect cells throughout the body.
              </p>

              <div className="space-y-6">
                {benefits.map((benefit, i) => (
                  <motion.div
                    key={benefit.title}
                    className="flex gap-4 p-4 rounded-xl bg-surface/50 border border-surface-3 hover:border-primary/20 transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.4 }}
                  >
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{benefit.title}</h3>
                      <p className="text-sm text-text-muted">{benefit.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
