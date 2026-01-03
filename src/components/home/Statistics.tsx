'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Shield, Lock, DollarSign, Globe } from 'lucide-react';
import React from 'react';

const stats = [
  { icon: Shield, value: 70, suffix: '%', label: 'Incident Reduction', description: 'with comprehensive training' },
  { icon: Lock, value: 99.9, suffix: '%', label: 'Account Compromise Prevention', description: 'with MFA implementation' },
  { icon: DollarSign, value: 4.45, suffix: 'M', label: 'Average Breach Cost Saved', description: 'per organization' },
  { icon: Globe, value: 54, suffix: '', label: 'African Countries', description: 'served across continent' },
];

const additionalStats = [
  '54 days faster breach containment with incident response',
  '43% reduction in social engineering attacks',
  '80% reduction in data exfiltration with training',
];

export default function Statistics() {
  return (
    <section className="py-20 bg-linear-to-b from-charcoal to-deep-void">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-holographic text-h2 mb-4">
            Proven Results
          </h2>
          <p className="text-muted-silver/80 text-body max-w-2xl mx-auto">
            Trusted by 500+ African businesses to protect their digital assets
          </p>
        </div>

        {/* Main Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </div>

        {/* Additional Stats */}
        <div className="glassmorphic rounded-2xl p-8 border border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {additionalStats.map((stat, index) => (
              <motion.div
                key={stat}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-cyber-red font-heading font-bold text-2xl mb-2">
                  {stat.split(' ')[0]}
                </div>
                <div className="text-muted-silver/80 text-sm">
                  {stat.split(' ').slice(1).join(' ')}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({ stat, index }: { stat: any; index: number }) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="glassmorphic rounded-xl p-6 border border-white/10 text-center"
    >
      {/* Icon */}
      <div className="w-12 h-12 rounded-lg bg-cyber-red/10 flex items-center justify-center mx-auto mb-4">
        <stat.icon size={24} className="text-cyber-red" />
      </div>

      {/* Animated Number */}
      <div className="font-heading font-bold text-cyber-red text-4xl mb-2">
        <AnimatedNumber value={stat.value} suffix={stat.suffix} shouldAnimate={inView} />
      </div>

      {/* Label */}
      <div className="font-semibold text-holographic text-sm mb-2">
        {stat.label}
      </div>

      {/* Description */}
      <div className="text-muted-silver/60 text-xs">
        {stat.description}
      </div>
    </motion.div>
  );
}

function AnimatedNumber({ value, suffix, shouldAnimate }: { value: number; suffix: string; shouldAnimate: boolean }) {
  const [displayValue, setDisplayValue] = React.useState(0);

  React.useEffect(() => {
    if (!shouldAnimate) {
      setDisplayValue(value);
      return;
    }

    const duration = 1000; // 1 second
    const frameDuration = 1000 / 60; // 60fps
    const totalFrames = Math.round(duration / frameDuration);
    let frame = 0;

    const counter = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const currentValue = Math.round(value * progress);

      setDisplayValue(currentValue);

      if (frame === totalFrames) {
        clearInterval(counter);
      }
    }, frameDuration);

    return () => clearInterval(counter);
  }, [value, shouldAnimate]);

  return (
    <>
      {displayValue}
      {suffix}
    </>
  );
}