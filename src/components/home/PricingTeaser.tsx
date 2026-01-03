"use client";

import { Check, Users, Building2, Globe } from "lucide-react";
import Button from "@/ui/Button";
import { motion } from "framer-motion";

const pricingTiers = [
  {
    level: "LEVEL A",
    title: "SMALL BUSINESS",
    description: "1-200 employees",
    price: "$1",
    unit: "/employee/tier",
    period: "$3/quarter",
    popular: false,
    features: [
      "All 3 tiers included",
      "Quarterly training cycles",
      "Certificates & reports",
      "Email support (24h response)",
      "Unlimited retakes",
      "Mobile access",
    ],
    color: "border-cyber-red/30",
    buttonText: "Explore Plans",
    delay: 0,
  },
  {
    level: "LEVEL B",
    title: "MID-MARKET",
    description: "200-2,000 employees",
    price: "$0.95",
    unit: "/employee/tier",
    period: "$2.85/quarter",
    popular: true,
    features: [
      "All features in Level A",
      "Advanced analytics",
      "Priority support (4h response)",
      "Mobile app access",
      "Bulk reporting",
      "Dedicated account manager",
    ],
    color: "border-cyber-red",
    buttonText: "Explore Plans",
    delay: 100,
  },
  {
    level: "LEVEL C",
    title: "ENTERPRISE",
    description: "2,000+ employees",
    price: "Custom",
    unit: "Enterprise Pricing",
    period: "Volume discounts",
    popular: false,
    features: [
      "All features in Levels A & B",
      "Custom content & integration",
      "SSO, SAML integration",
      "24/7 phone support",
      "SLA guarantee (99.9% uptime)",
      "Compliance consulting",
      "Advanced analytics & reporting",
    ],
    color: "border-terminal-green/30",
    buttonText: "Request Custom Quote",
    delay: 200,
  },
];

export default function PricingTeaser() {
  return (
    <section className="py-20 bg-deep-void">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-holographic text-h2 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-muted-silver/80 text-body max-w-2xl mx-auto">
            No setup fees. No hidden charges. Choose what works for your
            organization.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {pricingTiers.map((tier) => (
            <motion.div
              key={tier.level}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: tier.delay / 1000 }}
              className="relative"
            >
              {/* Popular Badge */}
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                  <div className="bg-cyber-red text-holographic text-xs font-semibold px-4 py-1 rounded-full">
                    MOST POPULAR
                  </div>
                </div>
              )}

              <div
                className={`glassmorphic rounded-2xl p-8 h-full border-2 ${
                  tier.color
                } ${
                  tier.popular ? "border-cyber-red" : ""
                } transition-all duration-300 hover:border-cyber-red/50`}
              >
                {/* Tier Header */}
                <div className="mb-6">
                  <div className="text-cyber-red font-heading font-bold text-sm uppercase tracking-wider mb-2">
                    {tier.level}
                  </div>
                  <h3 className="font-heading font-bold text-holographic text-2xl mb-2">
                    {tier.title}
                  </h3>
                  <p className="text-muted-silver/80 text-sm">
                    {tier.description}
                  </p>
                </div>

                {/* Price */}
                <div className="mb-8">
                  <div className="flex items-baseline mb-1">
                    <span className="font-heading font-bold text-holographic text-4xl">
                      {tier.price}
                    </span>
                    <span className="text-muted-silver/60 ml-2">
                      {tier.unit}
                    </span>
                  </div>
                  <div className="text-terminal-green text-sm font-medium">
                    {tier.period}
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <Check
                        size={16}
                        className="text-terminal-green mt-1 shrink-0"
                      />
                      <span className="text-muted-silver/80 text-sm">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  variant={tier.popular ? "primary" : "secondary"}
                  className="w-full"
                >
                  {tier.buttonText}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Africa Note */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-3 px-6 py-3 glassmorphic rounded-full border border-white/10">
            <Globe size={20} className="text-terminal-green" />
            <span className="text-sm text-muted-silver/70">
              Available in 54 African countries • Local payment methods (M-Pesa,
              Flutterwave)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
