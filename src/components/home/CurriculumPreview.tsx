'use client';

import { BookOpen, TrendingUp, Target } from 'lucide-react';
import Button from '@/ui/Button';
import { motion } from 'framer-motion';

const curriculumTiers = [
  {
    icon: BookOpen,
    title: 'TIER 1',
    subtitle: 'FOUNDATION',
    modules: ['Module 1', 'Module 2', 'Module 3', 'Module 4', 'Module 5'],
    duration: '10 hours',
    color: 'border-cyber-red/30',
    hoverColor: 'hover:border-cyber-red',
    delay: 0,
  },
  {
    icon: TrendingUp,
    title: 'TIER 2',
    subtitle: 'INTERMEDIATE',
    modules: ['Module 6', 'Module 7', 'Module 8', 'Module 9', 'Module 10'],
    duration: '15 hours',
    color: 'border-terminal-green/30',
    hoverColor: 'hover:border-terminal-green',
    delay: 100,
  },
  {
    icon: Target,
    title: 'TIER 3',
    subtitle: 'ADVANCED',
    modules: ['Module 11', 'Module 12', 'Module 13', 'Module 14', 'Module 15'],
    duration: '20 hours',
    color: 'border-warning-amber/30',
    hoverColor: 'hover:border-warning-amber',
    delay: 200,
  },
];

export default function CurriculumPreview() {
  return (
    <section className="py-20 bg-deep-void">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-holographic text-h2 mb-4">
            What You'll Learn
          </h2>
          <p className="text-muted-silver/80 text-body max-w-2xl mx-auto">
            Comprehensive cybersecurity training across 3 progressive tiers
          </p>
        </div>

        {/* Mobile Carousel Container */}
        <div className="md:hidden overflow-x-auto pb-8 -mx-6 px-6">
          <div className="flex space-x-6 min-w-max">
            {curriculumTiers.map((tier) => (
              <div key={tier.title} className="w-80 shrink-0">
                <CurriculumCard tier={tier} />
              </div>
            ))}
          </div>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-1 lg:grid-cols-3 gap-8">
          {curriculumTiers.map((tier) => (
            <motion.div
              key={tier.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: tier.delay / 1000 }}
            >
              <CurriculumCard tier={tier} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CurriculumCard({ tier }: { tier: any }) {
  return (
    <div className={`glassmorphic rounded-2xl p-8 h-full border-2 ${tier.color} ${tier.hoverColor} transition-all duration-300 group`}>
      {/* Icon & Title */}
      <div className="flex items-center space-x-4 mb-6">
        <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
          <tier.icon size={24} className="text-muted-silver" />
        </div>
        <div>
          <div className="font-heading font-bold text-holographic text-xl">
            {tier.title}
          </div>
          <div className="font-heading font-semibold text-muted-silver text-sm uppercase tracking-wider">
            {tier.subtitle}
          </div>
        </div>
      </div>

      {/* Modules List */}
      <div className="space-y-3 mb-8">
        {tier.modules.map((module: string, idx: number) => (
          <div key={module} className="flex items-center space-x-3">
            <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center">
              <span className="text-xs text-muted-silver">{idx + 1}</span>
            </div>
            <span className="text-muted-silver/80 text-sm">{module}</span>
          </div>
        ))}
      </div>

      {/* Duration & CTA */}
      <div className="border-t border-white/10 pt-6">
        <div className="flex justify-between items-center">
          <div className="text-sm text-muted-silver/60">
            Duration: {tier.duration}
          </div>
          <Button variant="tertiary" size="sm">
            Learn More
          </Button>
        </div>
      </div>
    </div>
  );
}