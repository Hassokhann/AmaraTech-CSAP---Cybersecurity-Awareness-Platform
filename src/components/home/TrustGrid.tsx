"use client";

import { Shield, Lock, Award } from "lucide-react";
import Button from "@/ui/Button";
import { motion } from "framer-motion";

const trustCards = [
  {
    icon: Shield,
    title: "Real-World Scenarios",
    description: "Learn from actual breach case studies, not just theory.",
    stat: "70% incident reduction",
    color: "text-cyber-red",
    delay: 0,
  },
  {
    icon: Lock,
    title: "Interactive Simulations",
    description:
      "Test your skills against simulated attacks. Master your reflexes.",
    stat: "Hands-on learning that sticks",
    color: "text-terminal-green",
    delay: 100,
  },
  {
    icon: Award,
    title: "Verified Credentials",
    description:
      "Earn industry-recognized certificates that prove your security expertise.",
    stat: "Shareable on LinkedIn",
    color: "text-warning-amber",
    delay: 200,
  },
];

export default function TrustGrid() {
  return (
    <section className="py-20 bg-linear-to-b from-deep-void to-charcoal">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-holographic text-h2 mb-4">
            Why CSAP?
          </h2>
          <p className="text-muted-silver/80 text-body max-w-2xl mx-auto">
            Africa's most comprehensive cybersecurity training platform, built
            for African businesses
          </p>
        </div>

        {/* Trust Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {trustCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="group"
            >
              <div className="glassmorphic rounded-2xl p-8 h-full border border-white/10 group-hover:border-cyber-red/30 transition-all duration-300">
                {/* Icon Container */}
                <div
                  className={`w-16 h-16 rounded-xl ${card.color} bg-${
                    card.color.split("-")[1]
                  }/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <card.icon size={32} />
                </div>

                {/* Content */}
                <h3 className="font-heading font-semibold text-holographic text-h4 mb-4">
                  {card.title}
                </h3>
                <p className="text-muted-silver/80 text-body mb-6 leading-relaxed">
                  {card.description}
                </p>

                {/* Stat */}
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-terminal-green" />
                  <span className="text-sm text-muted-silver font-medium">
                    {card.stat}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
