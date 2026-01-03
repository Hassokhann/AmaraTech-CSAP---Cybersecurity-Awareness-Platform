"use client";

import { motion } from "framer-motion";
import { Shield, ChevronRight } from "lucide-react";
import Button from "@/ui/Button";

export default function ProgramHeader() {
  return (
    <div className="container mx-auto px-6 mb-16">
      {/* Breadcrumb */}
      <div className="flex items-center space-x-2 text-sm text-muted-silver/60 mb-8">
        <a href="/" className="hover:text-cyber-red transition-colors">
          Home
        </a>
        <ChevronRight size={16} />
        <span>Program Details</span>
      </div>

      {/* Main Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        {/* Badge */}
        <div className="inline-flex items-center px-4 py-2 rounded-full glassmorphic border border-white/10 mb-8">
          <Shield className="w-4 h-4 text-cyber-red mr-2" />
          <span className="text-xs text-cyber-red font-medium">
            15 MODULES • 3 TIERS • CERTIFIED
          </span>
        </div>

        {/* Title */}
        <h1 className="font-heading font-bold text-holographic text-5xl md:text-6xl lg:text-7xl mb-6">
          What You'll Master
        </h1>

        {/* Subtitle */}
        <p className="text-muted-silver/80 text-xl max-w-3xl mx-auto mb-10">
          Cybersecurity fundamentals across 3 progressive tiers designed for
          African businesses
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {[
            { value: "15", label: "Interactive Modules" },
            { value: "3", label: "Progressive Tiers" },
            { value: "10h+", label: "Total Content" },
            { value: "54", label: "African Countries" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="glassmorphic rounded-xl p-4 border border-white/10"
            >
              <div className="text-cyber-red font-heading font-bold text-2xl mb-1">
                {stat.value}
              </div>
              <div className="text-muted-silver/70 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Divider */}
      <div className="relative mt-16">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-white/10"></div>
        </div>
        <div className="relative flex justify-center">
          <span className="glassmorphic px-4 text-sm text-muted-silver/60">
            MODULE BREAKDOWN
          </span>
        </div>
      </div>
    </div>
  );
}
