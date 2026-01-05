'use client';

import { motion } from 'framer-motion';
import AuthForm from '@/components/AuthForm';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';

export default function LoginPageContent() {
  return (
    <main className="min-h-screen bg-deep-void pt-24 pb-16">
      <Navbar/>
       
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Animations */}
        <section className="text-center mb-12">
          <motion.h1
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="font-heading font-bold text-holographic text-5xl md:text-6xl lg:text-7xl leading-tight mb-6"
          >
            Access Your Training
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-muted-silver/80 text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Login to continue your cybersecurity journey or sign up to join Africa's leading security awareness platform
          </motion.p>
        </section>

        {/* Combined Auth Form */}
        <AuthForm />

        {/* Additional Trust Signals */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="text-h2 font-heading font-h2 text-holographic text-center mb-8">
            Why Choose CSAP?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glassmorphic-card p-6 text-center">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-h3 font-heading font-h3 text-holographic mb-2">
                Africa-Focused
              </h3>
              <p className="text-body font-body text-muted-silver">
                Training tailored for 54 African countries with local support
              </p>
            </div>
            <div className="glassmorphic-card p-6 text-center">
              <div className="text-4xl mb-4">📈</div>
              <h3 className="text-h3 font-heading font-h3 text-holographic mb-2">
                Proven Results
              </h3>
              <p className="text-body font-body text-muted-silver">
                70% reduction in cybersecurity incidents with our training
              </p>
            </div>
            <div className="glassmorphic-card p-6 text-center">
              <div className="text-4xl mb-4">🎓</div>
              <h3 className="text-h3 font-heading font-h3 text-holographic mb-2">
                Certified Learning
              </h3>
              <p className="text-body font-body text-muted-silver">
                Earn industry-recognized certificates shareable on LinkedIn
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer/>
    </main>
  );
}