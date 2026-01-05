'use client';

import { motion } from 'framer-motion';
import ContactForm from '@/components/contact/ContactForm';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-deep-void overflow-hidden">
      <Navbar/>
      
      {/* Animated Background Elements */}
      <div className="fixed inset-0 z-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255, 31, 31, 0.15) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="relative z-10 pt-32 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Section with Animations */}
          <section className="text-center mb-16 relative">
            {/* Animated Glow Effect */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.1, scale: 1 }}
              transition={{ duration: 1.5 }}
              className="absolute -top-10 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-cyber-red/10 blur-3xl rounded-full"
            />
            
            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="font-heading font-bold text-holographic text-5xl md:text-6xl lg:text-7xl leading-tight mb-6"
            >
              Get In Touch
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-muted-silver/80 text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              We're here to help. Reach out with any questions about cybersecurity training for your organization.
            </motion.p>
          </section>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="glassmorphic-card p-8"
            >
              <h2 className="text-h2 font-heading font-h2 text-holographic mb-6">
                Send Us a Message
              </h2>
              <ContactForm />
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-8"
            >
              {/* Direct Contact */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="glassmorphic-card p-6"
              >
                <h3 className="text-h3 font-heading font-h3 text-holographic mb-4">
                  Direct Contact
                </h3>
                <ul className="space-y-3 text-body font-body text-muted-silver">
                  <motion.li 
                    whileHover={{ x: 5 }}
                    className="flex items-center"
                  >
                    <span className="mr-3">📧</span>
                    <a href="mailto:support@amaratech.com" className="hover:text-cyber-red transition-colors">
                      support@amaratech.com
                    </a>
                  </motion.li>
                  <motion.li 
                    whileHover={{ x: 5 }}
                    className="flex items-center"
                  >
                    <span className="mr-3">📱</span>
                    <span>+234 (0) 800 CSAP-NOW</span>
                    <span className="ml-2 text-small text-terminal-green">(WhatsApp available)</span>
                  </motion.li>
                  <motion.li 
                    whileHover={{ x: 5 }}
                    className="flex items-center"
                  >
                    <span className="mr-3">⏰</span>
                    <span>Support Hours: Mon-Fri 9AM-6PM WAT</span>
                  </motion.li>
                </ul>
              </motion.div>

              {/* Office Locations */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="glassmorphic-card p-6"
              >
                <h3 className="text-h3 font-heading font-h3 text-holographic mb-4">
                  Office Locations
                </h3>
                <ul className="space-y-3 text-body font-body text-muted-silver">
                  <motion.li 
                    whileHover={{ x: 5 }}
                    className="flex items-center"
                  >
                    <span className="mr-3">📍</span>
                    <span>Lagos, Nigeria (HQ)</span>
                  </motion.li>
                  <motion.li 
                    whileHover={{ x: 5 }}
                    className="flex items-center"
                  >
                    <span className="mr-3">📍</span>
                    <span>Accra, Ghana</span>
                  </motion.li>
                  <motion.li 
                    whileHover={{ x: 5 }}
                    className="flex items-center"
                  >
                    <span className="mr-3">📍</span>
                    <span>Johannesburg, South Africa</span>
                  </motion.li>
                </ul>
              </motion.div>

              {/* Quick FAQ */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="glassmorphic-card p-6"
              >
                <h3 className="text-h3 font-heading font-h3 text-holographic mb-4">
                  Quick Answers
                </h3>
                <ul className="space-y-3 text-body font-body text-muted-silver">
                  <motion.li 
                    whileHover={{ x: 5 }}
                    className="flex items-start"
                  >
                    <span className="mr-2 text-terminal-green">✓</span>
                    <span><strong>Onboarding:</strong> Typically 1-2 business days</span>
                  </motion.li>
                  <motion.li 
                    whileHover={{ x: 5 }}
                    className="flex items-start"
                  >
                    <span className="mr-2 text-terminal-green">✓</span>
                    <span><strong>Customization:</strong> Available for all plans</span>
                  </motion.li>
                  <motion.li 
                    whileHover={{ x: 5 }}
                    className="flex items-start"
                  >
                    <span className="mr-2 text-terminal-green">✓</span>
                    <span><strong>ROI:</strong> See results within first quarter</span>
                  </motion.li>
                  <motion.li 
                    whileHover={{ x: 5 }}
                    className="flex items-start"
                  >
                    <span className="mr-2 text-terminal-green">✓</span>
                    <span><strong>Free Trial:</strong> 14 days for all new users</span>
                  </motion.li>
                </ul>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
      
      <Footer/>
    </main>
  );
}