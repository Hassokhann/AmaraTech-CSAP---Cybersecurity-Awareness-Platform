"use client";

import Button from "@/ui/Button";
import { Shield, Play } from "lucide-react";
import { motion } from "framer-motion";

export default function FinalCTA() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-linear-to-br from-cyber-red/5 via-deep-void to-charcoal" />
        <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-cyber-red to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-linear-to-r from-transparent via-terminal-green to-transparent" />

        {/* Animated Shields */}
        <div className="absolute top-1/4 left-10 animate-bounce">
          <Shield className="w-12 h-12 text-cyber-red/20" />
        </div>
        <div className="absolute bottom-1/4 right-10 animate-pulse delay-1000">
          <Shield className="w-16 h-16 text-terminal-green/20" />
        </div>
      </div>

      <div className="container relative z-10 mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Icon */}
          <div className="w-20 h-20 rounded-2xl bg-cyber-red/10 flex items-center justify-center mx-auto mb-8">
            <Shield className="w-10 h-10 text-cyber-red" />
          </div>

          {/* Headline */}
          <h2 className="font-heading font-bold text-holographic text-4xl md:text-5xl mb-6">
            Ready to Secure Africa's Future?
          </h2>

          {/* Description */}
          <p className="text-muted-silver/80 text-lg max-w-2xl mx-auto mb-10">
            Join 500+ African businesses protecting their digital assets with
            CSAP. Start your journey to cybersecurity excellence today.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="primary" size="lg" className="group">
              <span className="flex items-center">
                Start Your Free Trial Now
                <Shield className="ml-3 group-hover:rotate-12 transition-transform duration-300" />
              </span>
            </Button>

            <Button variant="secondary" size="lg" className="group">
              <span className="flex items-center">
                <Play className="mr-3 group-hover:scale-110 transition-transform duration-300" />
                Schedule Demo
              </span>
            </Button>
          </div>

          {/* Trust Badge */}
          <div className="mt-12">
            <div className="inline-flex items-center space-x-4 text-sm text-muted-silver/60">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-terminal-green" />
                <span>No credit card required</span>
              </div>
              <div className="h-4 w-px bg-white/20" />
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-terminal-green" />
                <span>14-day free trial</span>
              </div>
              <div className="h-4 w-px bg-white/20" />
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-terminal-green" />
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
