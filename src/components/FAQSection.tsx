'use client';

import { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  items: FAQItem[];
}

export default function FAQSection({ items }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div
          key={index}
          className={`border border-charcoal/30 rounded-lg overflow-hidden transition-all duration-300 ${
            openIndex === index ? 'bg-charcoal/50' : 'bg-charcoal/30'
          }`}
        >
          <button
            onClick={() => toggleItem(index)}
            className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-charcoal/40 transition-colors"
          >
            <span className="text-h4 font-heading font-h4 text-holographic">
              {item.question}
            </span>
            <span className="text-cyber-red text-xl transition-transform duration-300">
              {openIndex === index ? '−' : '+'}
            </span>
          </button>
          <div
            className={`px-6 overflow-hidden transition-all duration-300 ${
              openIndex === index ? 'max-h-96 pb-4' : 'max-h-0'
            }`}
          >
            <p className="text-body font-body text-muted-silver">{item.answer}</p>
          </div>
        </div>
      ))}
    </div>
  );
}