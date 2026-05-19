"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import { ChevronDown, Shield, FlaskConical, Award, ArrowRight, Check } from "lucide-react";

// Particle component
function Particle({ delay }: { delay: number }) {
  return (
    <motion.div
      className="absolute w-1 h-1 rounded-full bg-primary"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        opacity: 0,
      }}
      animate={{
        opacity: [0, 0.8, 0],
        y: [0, -80 - Math.random() * 40],
        x: (Math.random() - 0.5) * 40,
      }}
      transition={{
        duration: 3 + Math.random() * 2,
        delay: delay,
        repeat: Infinity,
        repeatDelay: Math.random() * 3,
        ease: "easeOut",
      }}
    />
  );
}

// SVG Vial Component
function VialSVG({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Cap */}
      <defs>
        <linearGradient id="capGrad" x1="40" y1="0" x2="120" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4a4a5a" />
          <stop offset="0.5" stopColor="#6a6a7a" />
          <stop offset="1" stopColor="#3a3a4a" />
        </linearGradient>
        <linearGradient id="glassGrad" x1="50" y1="60" x2="110" y2="280" gradientUnits="userSpaceOnUse">
          <stop stopColor="rgba(255,255,255,0.15)" />
          <stop offset="0.3" stopColor="rgba(255,255,255,0.08)" />
          <stop offset="0.7" stopColor="rgba(255,255,255,0.05)" />
          <stop offset="1" stopColor="rgba(255,255,255,0.1)" />
        </linearGradient>
        <linearGradient id="powderGrad" x1="65" y1="180" x2="95" y2="270" gradientUnits="userSpaceOnUse">
          <stop stopColor="#e8e8f0" />
          <stop offset="1" stopColor="#c8c8d8" />
        </linearGradient>
        <linearGradient id="labelGrad" x1="55" y1="100" x2="105" y2="170" gradientUnits="userSpaceOnUse">
          <stop stopColor="rgba(0,212,255,0.9)" />
          <stop offset="1" stopColor="rgba(167,139,250,0.9)" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        <filter id="vialGlow">
          <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      {/* Glass body */}
      <path
        d="M55 60 L55 30 Q55 15 65 15 L95 15 Q105 15 105 30 L105 60 L115 280 Q115 305 95 305 L65 305 Q45 305 45 280 L55 60Z"
        fill="url(#glassGrad)"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="1"
      />

      {/* Glass reflection */}
      <path
        d="M60 65 L60 280 Q60 295 70 295"
        stroke="rgba(255,255,255,0.15)"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />

      {/* Cap */}
      <rect x="52" y="8" width="56" height="22" rx="4" fill="url(#capGrad)" />
      <rect x="55" y="12" width="50" height="4" rx="2" fill="rgba(255,255,255,0.1)" />

      {/* Label background */}
      <rect x="58" y="100" width="44" height="60" rx="4" fill="rgba(0,0,0,0.4)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />

      {/* Label - Brand name */}
      <text x="80" y="120" textAnchor="middle" fill="url(#labelGrad)" fontSize="10" fontWeight="bold" fontFamily="system-ui">
        PepZen
      </text>

      {/* Label - Product name */}
      <text x="80" y="138" textAnchor="middle" fill="white" fontSize="13" fontWeight="bold" fontFamily="system-ui">
        BPC-157
      </text>

      {/* Label - Dosage */}
      <text x="80" y="153" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="8" fontFamily="system-ui">
        10 mg
      </text>

      {/* Label - decorative line */}
      <line x1="65" y1="160" x2="95" y2="160" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />

      {/* Powder inside */}
      <ellipse cx="80" cy="260" rx="25" ry="35" fill="url(#powderGrad)" opacity="0.7" />

      {/* Small glowing particles around vial */}
      <circle cx="40" cy="150" r="2" fill="#00d4ff" opacity="0.6" filter="url(#glow)" />
      <circle cx="120" cy="120" r="1.5" fill="#a78bfa" opacity="0.5" filter="url(#glow)" />
      <circle cx="35" cy="200" r="1" fill="#00d4ff" opacity="0.4" filter="url(#glow)" />
      <circle cx="125" cy="180" r="2" fill="#a78bfa" opacity="0.4" filter="url(#glow)" />
      <circle cx="45" cy="100" r="1.5" fill="#00d4ff" opacity="0.5" filter="url(#glow)" />
    </svg>
  );
}

// Floating label component
function FloatingLabel({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.6, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export default function HeroSection() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  const particles = Array.from({ length: 30 }, (_, i) => i);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((i) => (
          <Particle key={i} delay={i * 0.3} />
        ))}
      </div>

      {/* Content */}
      <motion.div style={{ y, opacity }} className="relative z-10 w-full max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Text Content */}
          <div className="space-y-8">
            {/* Badge */}
            <FloatingLabel delay={0.1}>
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-2 border border-surface-3"
                animate={{ borderColor: ["rgba(255,255,255,0.1)", "rgba(0,212,255,0.3)", "rgba(255,255,255,0.1)"] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <FlaskConical className="w-4 h-4 text-primary" />
                <span className="text-sm text-text-muted">Lab-Tested &bull; 99% Purity</span>
              </motion.div>
            </FloatingLabel>

            {/* Heading */}
            <FloatingLabel delay={0.2}>
              <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight">
                <span className="block">Cutting-Edge</span>
                <span className="block gradient-text glow-text">Peptides</span>
                <span className="block text-3xl md:text-4xl text-text-muted font-normal mt-2">
                  Precision in Every Vial
                </span>
              </h1>
            </FloatingLabel>

            {/* Description */}
            <FloatingLabel delay={0.3}>
              <p className="text-lg text-text-muted max-w-md leading-relaxed">
                Discover the future of cellular repair with our premium BPC-157 peptide.
                Lab-verified purity, third-party tested, trusted by thousands worldwide.
              </p>
            </FloatingLabel>

            {/* CTA Buttons */}
            <FloatingLabel delay={0.4}>
              <div className="flex flex-wrap gap-4">
                <motion.button
                  className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-primary to-accent text-black font-semibold text-lg overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Shop Now
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </motion.button>
                <motion.button
                  className="px-8 py-4 rounded-full border border-surface-3 text-foreground hover:border-primary/50 transition-colors font-medium"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View Lab Reports
                </motion.button>
              </div>
            </FloatingLabel>

            {/* Trust Badges */}
            <FloatingLabel delay={0.5}>
              <div className="flex flex-wrap items-center gap-6 pt-4">
                <div className="flex items-center gap-2 text-text-muted">
                  <Shield className="w-5 h-5 text-primary" />
                  <span className="text-sm">SSL Secured</span>
                </div>
                <div className="flex items-center gap-2 text-text-muted">
                  <Award className="w-5 h-5 text-accent" />
                  <span className="text-sm">3rd Party Tested</span>
                </div>
                <div className="flex items-center gap-2 text-text-muted">
                  <Check className="w-5 h-5 text-gold" />
                  <span className="text-sm">Free Shipping 100+</span>
                </div>
              </div>
            </FloatingLabel>

            {/* Discount Banner */}
            <FloatingLabel delay={0.6}>
              <motion.div
                className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-gold/10 border border-gold/20"
                whileHover={{ borderColor: "rgba(212,168,87,0.5)" }}
              >
                <span className="text-gold font-bold text-lg">25% OFF</span>
                <span className="text-text-muted text-sm">your first order</span>
              </motion.div>
            </FloatingLabel>
          </div>

          {/* Right - Animated Vial */}
          <div className="relative flex items-center justify-center">
            {/* Rotating ring */}
            <motion.div
              className="absolute w-80 h-80 rounded-full border border-primary/10"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-primary rounded-full shadow-lg shadow-primary/50" />
            </motion.div>
            <motion.div
              className="absolute w-96 h-96 rounded-full border border-accent/10"
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            >
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-accent rounded-full shadow-lg shadow-accent/50" />
            </motion.div>

            {/* Vial */}
            <motion.div
              className="relative z-10"
              animate={{
                rotateY: mousePos.x,
                rotateX: -mousePos.y,
                y: [0, -15, 0],
              }}
              transition={{
                rotateY: { type: "spring", stiffness: 50, damping: 15 },
                rotateX: { type: "spring", stiffness: 50, damping: 15 },
                y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
              }}
              style={{
                perspective: "1000px",
                transformStyle: "preserve-3d",
              }}
            >
              {/* Glow behind vial */}
              <div className="absolute inset-0 -z-10">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-64 bg-primary/20 rounded-full blur-2xl" />
              </div>

              <VialSVG className="w-48 h-96 drop-shadow-2xl" />

              {/* Powder spilling effect */}
              <motion.div
                className="absolute -bottom-4 left-1/2 -translate-x-1/2"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <div className="w-24 h-4 bg-white/10 rounded-full blur-lg" />
              </motion.div>
            </motion.div>

            {/* Floating stat cards */}
            <motion.div
              className="absolute -left-8 top-1/4 px-4 py-3 rounded-xl bg-surface-2/90 backdrop-blur-sm border border-surface-3"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="text-xs text-text-muted">Purity</div>
              <div className="text-xl font-bold text-primary">99.1%</div>
            </motion.div>

            <motion.div
              className="absolute -right-4 bottom-1/3 px-4 py-3 rounded-xl bg-surface-2/90 backdrop-blur-sm border border-surface-3"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="text-xs text-text-muted">Reviews</div>
              <div className="flex items-center gap-1">
                <span className="text-xl font-bold text-gold">4.9</span>
                <span className="text-gold text-sm">★★★★★</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-6 h-6 text-text-muted" />
        </motion.div>
      </motion.div>
    </section>
  );
}
