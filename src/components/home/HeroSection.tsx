"use client";

import { Shield, ChevronRight, Play } from "lucide-react";
import Button from "@/ui/Button";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden mt-22">
      {/* Parallax Background */}
      <div className="absolute inset-0 z-0">
        {/* Animated Shield Grid */}
        <div className="absolute inset-0 opacity-10">
          {[...Array(9)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${(i % 3) * 33 + 16}%`,
                top: `${Math.floor(i / 3) * 33 + 16}%`,
              }}
              animate={{
                y: [0, -10, 0],
                rotate: [0, 5, 0],
              }}
              transition={{
                duration: 3,
                delay: i * 0.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Shield className="w-16 h-16 text-cyber-red/30" />
            </motion.div>
          ))}
        </div>

        {/* Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-red/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-terminal-green/5 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container relative z-10 mx-auto px-6 text-center">
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center px-4 py-2 rounded-full bg-charcoal/50 border border-cyber-red/30 mb-8"
        >
          <Shield className="w-4 h-4 text-cyber-red mr-2" />
          <span className="text-xs text-cyber-red font-medium">
            Trusted by 500+ African Companies
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="font-heading font-bold text-holographic text-5xl md:text-6xl lg:text-7xl leading-tight mb-6"
        >
          Secure the Future
        </motion.h1>

        {/* Subheadline */}
        <motion.h2
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-heading font-semibold text-cyber-red text-2xl md:text-3xl lg:text-4xl leading-tight mb-8"
        >
          Master Cybersecurity Awareness
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-muted-silver/80 text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Master the fundamentals of cybersecurity before an attack happens. Our
          comprehensive, interactive training teaches you to spot threats,
          protect data, and respond to incidents before they escalate.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button variant="primary" size="lg" className="group">
            <span className="flex items-center">
              Start Free Trial
              <ChevronRight className="ml-3 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
          </Button>

          <Button variant="secondary" size="lg" className="group">
            <span className="flex items-center">
              <Play className="mr-3 group-hover:scale-110 transition-transform duration-300" />
              Watch 2min Demo
            </span>
          </Button>
        </motion.div>

        {/* Stats Preview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 max-w-4xl mx-auto"
        >
          {[
            { value: "70%", label: "Incident Reduction" },
            { value: "99.9%", label: "Account Compromise Prevention" },
            { value: "$4.45M", label: "Average Breach Cost Saved" },
            { value: "54", label: "African Countries Served" },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className="glassmorphic rounded-xl p-6 border border-white/10"
            >
              <div className="text-cyber-red font-heading font-bold text-3xl mb-2">
                {stat.value}
              </div>
              <div className="text-muted-silver/80 text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
