"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="relative rounded-3xl overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-surface-2 via-surface to-surface-2" />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

          {/* Content */}
          <div className="relative grid md:grid-cols-2 gap-12 items-center p-12 md:p-16">
            <div>
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20 mb-6"
                animate={{ borderColor: ["rgba(212,168,87,0.2)", "rgba(212,168,87,0.5)", "rgba(212,168,87,0.2)"] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <span className="text-gold font-semibold text-sm">Limited Offer</span>
              </motion.div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Unlock <span className="text-gold">25% Off</span> Your First Order
              </h2>
              <p className="text-text-muted text-lg mb-8">
                Subscribe for exclusive updates, offers, and peptide wellness tips.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-5 py-3 rounded-full bg-surface-3 border border-surface-3 focus:border-primary/50 focus:outline-none text-foreground placeholder:text-text-muted"
                />
                <motion.button
                  className="px-8 py-3 rounded-full bg-gradient-to-r from-primary to-accent text-black font-semibold whitespace-nowrap"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Subscribe
                </motion.button>
              </div>
            </div>

            {/* Decorative element */}
            <div className="hidden md:flex items-center justify-center">
              <motion.div
                className="relative"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 blur-xl" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-6xl font-bold gradient-text">25%</span>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
