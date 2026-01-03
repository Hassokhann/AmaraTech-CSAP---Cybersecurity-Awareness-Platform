'use client';

import { useState } from 'react';

interface PricingCardProps {
  title: string;
  subtitle: string;
  price: string;
  period: string;
  features: string[];
  ctaText: string;
  ctaLink: string;
  popular?: boolean;
  variant?: 'primary' | 'secondary';
}

export default function PricingCard({
  title,
  subtitle,
  price,
  period,
  features,
  ctaText,
  ctaLink,
  popular = false,
  variant = 'primary',
}: PricingCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`relative p-8 rounded-2xl transition-all duration-300 ${
        popular
          ? 'border-2 border-cyber-red bg-charcoal/90'
          : 'border border-charcoal/30 bg-charcoal/80'
      } ${isHovered ? 'transform -translate-y-2 shadow-xl' : ''}`}
      style={{
        backdropFilter: 'blur(10px)',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <span className="bg-cyber-red text-holographic text-small font-button px-4 py-1 rounded-full">
            MOST POPULAR
          </span>
        </div>
      )}

      <div className="text-center mb-8">
        <h3 className="text-h3 font-heading font-h3 text-holographic mb-2">
          {title}
        </h3>
        <p className="text-body font-body text-muted-silver">{subtitle}</p>
      </div>

      <div className="text-center mb-8">
        <div className="text-4xl font-heading font-bold text-holographic mb-2">
          {price}
        </div>
        <p className="text-body font-body text-muted-silver">{period}</p>
      </div>

      <ul className="space-y-4 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center">
            <span className="text-terminal-green mr-3">✓</span>
            <span className="text-body font-body text-muted-silver">{feature}</span>
          </li>
        ))}
      </ul>

      <div className="text-center">
        <a
          href={ctaLink}
          className={`inline-block px-8 py-3 rounded-lg font-button transition-all duration-200 ${
            variant === 'primary'
              ? 'bg-cyber-red text-holographic hover:bg-cyber-red/90 hover:scale-105 hover:animate-pulse-red'
              : 'border-2 border-cyber-red text-cyber-red hover:bg-cyber-red/10 hover:scale-105'
          }`}
        >
          {ctaText}
        </a>
      </div>
    </div>
  );
}