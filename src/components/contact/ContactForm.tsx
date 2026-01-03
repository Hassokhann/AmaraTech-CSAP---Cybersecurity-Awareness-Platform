'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', company: '', subject: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-small font-button text-muted-silver mb-2">
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 bg-charcoal/50 border border-charcoal/50 rounded-lg text-body font-body text-holographic focus:outline-none focus:border-cyber-red focus:ring-1 focus:ring-cyber-red transition-colors"
          placeholder="Your name"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-small font-button text-muted-silver mb-2">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 bg-charcoal/50 border border-charcoal/50 rounded-lg text-body font-body text-holographic focus:outline-none focus:border-cyber-red focus:ring-1 focus:ring-cyber-red transition-colors"
          placeholder="you@company.com"
        />
      </div>

      <div>
        <label htmlFor="company" className="block text-small font-button text-muted-silver mb-2">
          Company
        </label>
        <input
          type="text"
          id="company"
          name="company"
          value={formData.company}
          onChange={handleChange}
          className="w-full px-4 py-3 bg-charcoal/50 border border-charcoal/50 rounded-lg text-body font-body text-holographic focus:outline-none focus:border-cyber-red focus:ring-1 focus:ring-cyber-red transition-colors"
          placeholder="Company name (optional)"
        />
      </div>

      <div>
        <label htmlFor="subject" className="block text-small font-button text-muted-silver mb-2">
          Subject
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 bg-charcoal/50 border border-charcoal/50 rounded-lg text-body font-body text-holographic focus:outline-none focus:border-cyber-red focus:ring-1 focus:ring-cyber-red transition-colors"
          placeholder="How can we help?"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-small font-button text-muted-silver mb-2">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={5}
          className="w-full px-4 py-3 bg-charcoal/50 border border-charcoal/50 rounded-lg text-body font-body text-holographic focus:outline-none focus:border-cyber-red focus:ring-1 focus:ring-cyber-red transition-colors resize-none"
          placeholder="Tell us about your cybersecurity training needs..."
        />
      </div>

      {isSubmitted ? (
        <div className="p-4 bg-terminal-green/10 border border-terminal-green/30 rounded-lg">
          <p className="text-body font-body text-terminal-green text-center">
            ✅ Message sent! We'll get back to you within 24 hours.
          </p>
        </div>
      ) : (
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 px-6 bg-cyber-red text-holographic font-button rounded-lg hover:bg-cyber-red/90 hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'SENDING...' : 'SEND MESSAGE'}
        </button>
      )}
    </form>
  );
}