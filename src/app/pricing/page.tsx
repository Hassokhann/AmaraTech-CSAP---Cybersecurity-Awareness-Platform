import { Metadata } from 'next';
import PricingCard from '@/components/pricing/PricingCard';
import FAQSection from '@/components/FAQSection';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Cybersecurity Training Pricing | Affordable Plans for Africa',
  description: 'Simple pricing for all organizations. Level A: $1/employee',
  keywords: 'cybersecurity pricing, affordable security training, Africa cybersecurity cost',
};

const faqItems = [
  {
    question: 'Can we customize the training?',
    answer: 'Yes, especially for Enterprise plans. We offer custom content and integration options.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept M-Pesa, Flutterwave, Stripe, PayPal, and bank transfers in multiple currencies (USD, ZAR, NGN, KES, GHS, ETB).',
  },
  {
    question: 'Do you offer discounts for multiple years?',
    answer: 'Yes, we offer volume discounts for annual commitments and multi-year contracts.',
  },
  {
    question: "What's your refund policy?",
    answer: 'We offer a 30-day money-back guarantee for all new customers. Enterprise plans have custom terms.',
  },
];

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-deep-void pt-24 pb-16">
      <Navbar />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <section className="text-center mb-16">
          <h1 className="text-h1 font-heading font-h1 text-holographic mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-body font-body text-muted-silver max-w-2xl mx-auto">
            No setup fees. No hidden charges. Choose what works for you.
          </p>
        </section>

        {/* Pricing Cards */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Level A: Small Business */}
          <PricingCard
            title="LEVEL A: SMALL BUSINESS"
            subtitle="1-200 employees"
            price="$1/employee/tier"
            period="$3/quarter (all tiers)"
            popular={false}
            features={[
              'All 3 tiers included',
              'Quarterly training cycles',
              'Certificates & reports',
              'Email support (24h response)',
              'Unlimited retakes',
              'Mobile access',
            ]}
            ctaText="GET STARTED"
            ctaLink="/signup"
          />

          {/* Level B: Mid-Market (Popular) */}
          <PricingCard
            title="LEVEL B: MID-MARKET"
            subtitle="200-2,000 employees"
            price="$0.95/employee/tier"
            period="$2.85/quarter"
            popular={true}
            features={[
              'All 3 tiers included',
              'Quarterly training cycles',
              'Advanced analytics',
              'Priority support (4h response)',
              'Unlimited retakes',
              'Mobile app access',
              'Bulk reporting',
            ]}
            ctaText="GET STARTED"
            ctaLink="/signup"
          />

          {/* Level C: Enterprise */}
          <PricingCard
            title="LEVEL C: ENTERPRISE"
            subtitle="2,000+ employees"
            price="Custom Enterprise Pricing"
            period="Contact for quote"
            popular={false}
            features={[
              'All features in Tiers A & B',
              'Custom content & integration',
              'Dedicated account manager',
              'SSO, SAML integration',
              '24/7 phone support',
              'SLA guarantee (99.9% uptime)',
              'Advanced analytics & reporting',
              'Compliance consulting',
            ]}
            ctaText="REQUEST CUSTOM QUOTE"
            ctaLink="/contact"
            variant="secondary"
          />
        </section>

        {/* FAQ Section */}
        <section className="max-w-4xl mx-auto">
          <h2 className="text-h2 font-heading font-h2 text-holographic text-center mb-12">
            Frequently Asked Questions
          </h2>
          <FAQSection items={faqItems} />
        </section>
      </div>
      <Footer/>
    </main>
  );
}