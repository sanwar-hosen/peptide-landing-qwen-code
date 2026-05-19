"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown, ShoppingCart } from "lucide-react";

const faqs = [
  {
    q: "What is BPC-157?",
    a: "BPC-157 is a synthetic peptide consisting of 15 amino acids. It's derived from a body protection compound found in human gastric juice. Research indicates it may support tissue repair, reduce inflammation, and promote healing throughout the body.",
  },
  {
    q: "What form does the peptide come in?",
    a: "Our BPC-157 comes as a lyophilized (freeze-dried) powder in a sterile vial. It must be reconstituted with bacteriostatic water before use. Detailed reconstitution instructions are included with every order.",
  },
  {
    q: "How pure is your BPC-157?",
    a: "Every batch is independently tested via HPLC (High-Performance Liquid Chromatography) and achieves >99% purity. Certificates of Analysis are available for every lot number on our website.",
  },
  {
    q: "Is this for human consumption?",
    a: "Our peptides are sold for research and laboratory use only. They are not intended for human consumption. Please consult with a qualified healthcare professional regarding peptide use.",
  },
  {
    q: "How do I store the peptide?",
    a: "Store lyophilized (powder) vials at room temperature, away from light and moisture. Once reconstituted, refrigerate at 2-8°C and use within 30 days for optimal potency.",
  },
  {
    q: "Do you offer shipping internationally?",
    a: "Yes, we ship worldwide. Domestic orders over $100 qualify for free shipping. International shipping rates vary by destination. All orders are discreetly packaged and include tracking.",
  },
  {
    q: "What is your return policy?",
    a: "We offer a 30-day satisfaction guarantee on unopened products. If you're not satisfied, contact our support team and we'll arrange a full refund or exchange.",
  },
];

function FAQItem({ question, answer, isOpen, toggle }: { question: string; answer: string; isOpen: boolean; toggle: () => void }) {
  return (
    <div className="border-b border-surface-3">
      <button
        className="w-full flex items-center justify-between py-5 text-left group"
        onClick={toggle}
      >
        <span className="font-medium group-hover:text-primary transition-colors pr-4">{question}</span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown className="w-5 h-5 text-text-muted flex-shrink-0" />
        </motion.div>
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <p className="pb-5 text-text-muted leading-relaxed">{answer}</p>
      </motion.div>
    </div>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-2 border border-surface-3 mb-6">
                <span className="text-sm text-text-muted">FAQ</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Still Need <span className="gradient-text">Help?</span>
              </h2>
              <p className="text-text-muted mb-8">
                Have questions about our peptides? We've compiled answers to the most common inquiries.
              </p>
              <motion.button
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary to-accent text-black font-semibold"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ShoppingCart className="w-4 h-4" />
                Contact Support
              </motion.button>
            </motion.div>
          </div>

          {/* Right - FAQ Accordion */}
          <div className="space-y-0">
            {faqs.map((faq, i) => (
              <FAQItem
                key={i}
                question={faq.q}
                answer={faq.a}
                isOpen={openIndex === i}
                toggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
