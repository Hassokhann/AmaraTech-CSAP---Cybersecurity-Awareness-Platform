"use client";
import { Check, Users, Building2, Globe } from "lucide-react";
import Button from "@/ui/Button";
import { motion } from "framer-motion";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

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

// FAQ Items - separate from pricingTiers
const faqItems = [
  {
    question: "Can we customize the training content?",
    answer: "Yes! Our Enterprise plan (Level C) includes fully customizable training content tailored to your organization's specific needs, industry regulations, and internal policies."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept multiple payment methods including M-Pesa, Flutterwave, credit cards (via Stripe), PayPal, and bank transfers in multiple currencies (USD, NGN, ZAR, KES, GHS, ETB)."
  },
  {
    question: "Do you offer discounts for annual commitments?",
    answer: "Yes, we offer up to 20% discount for annual payments. Enterprise customers can also benefit from volume discounts and multi-year contracts."
  },
  {
    question: "What's your refund policy?",
    answer: "We offer a 30-day money-back guarantee for all new customers. If you're not satisfied with our training, we'll issue a full refund."
  },
  {
    question: "How long does setup and onboarding take?",
    answer: "Setup typically takes 1-2 business days. Onboarding includes account configuration, user import, and initial training sessions."
  },
  {
    question: "Do you offer free trials?",
    answer: "Yes, we offer a 14-day free trial for up to 5 users so you can evaluate our platform before committing."
  }
];

export default function PricingTeaser() {
  return (
    <main className="min-h-screen bg-deep-void">
      <Navbar/>
      <div className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          {/* Section Header with Animations */}
          <section className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="font-heading font-bold text-holographic text-5xl md:text-6xl lg:text-7xl leading-tight mb-6"
            >
              Simple, Transparent Pricing
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-muted-silver/80 text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              No setup fees. No hidden charges. Choose what works for your organization.
            </motion.p>

            {/* Stats Animation */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex justify-center space-x-8 mt-12"
            >
              {[
                { value: '$1', label: 'Starting Price', color: 'text-terminal-green' },
                { value: '54', label: 'Countries', color: 'text-cyber-red' },
                { value: '99.9%', label: 'Uptime', color: 'text-terminal-green' },
                { value: '24/7', label: 'Support', color: 'text-cyber-red' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="text-center"
                >
                  <div className={`text-2xl font-heading font-bold ${stat.color}`}>{stat.value}</div>
                  <div className="text-sm text-muted-silver mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </section>

          {/* Pricing Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20"
          >
            {pricingTiers.map((tier) => (
              <motion.div
                key={tier.level}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: tier.delay / 1000 }}
                className="relative"
                whileHover={{ y: -5 }}
              >
                {/* Popular Badge */}
                {tier.popular && (
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.2 }}
                    className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10"
                  >
                    <div className="bg-cyber-red text-holographic text-xs font-semibold px-4 py-1 rounded-full shadow-lg">
                      MOST POPULAR
                    </div>
                  </motion.div>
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
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: idx * 0.1 }}
                        className="flex items-start space-x-3"
                      >
                        <Check
                          size={16}
                          className="text-terminal-green mt-1 shrink-0"
                        />
                        <span className="text-muted-silver/80 text-sm">
                          {feature}
                        </span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      variant={tier.popular ? "primary" : "secondary"}
                      className="w-full"
                    >
                      {tier.buttonText}
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Africa Note */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mt-12"
          >
            <div className="inline-flex items-center space-x-3 px-6 py-3 glassmorphic rounded-full border border-white/10 hover:border-cyber-red/30 transition-all duration-300">
              <Globe size={20} className="text-terminal-green" />
              <span className="text-sm text-muted-silver/70">
                Available in 54 African countries • Local payment methods (M-Pesa,
                Flutterwave)
              </span>
            </div>
          </motion.div>

          {/* FAQ Section */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto mt-20"
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-h2 font-heading font-h2 text-holographic text-center mb-12"
            >
              Frequently Asked Questions
            </motion.h2>
            <FAQSection items={faqItems} />
          </motion.section>

          {/* Final CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-20 text-center"
          >
            <div className="inline-flex items-center space-x-8 text-small text-muted-silver">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-terminal-green rounded-full animate-pulse" />
                <span>30-day money-back guarantee</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-terminal-green rounded-full animate-pulse" />
                <span>14-day free trial available</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-terminal-green rounded-full animate-pulse" />
                <span>24/7 support for all plans</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer/>
    </main>
  );
}