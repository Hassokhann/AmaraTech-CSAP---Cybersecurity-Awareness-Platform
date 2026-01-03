import { Metadata } from 'next';
import ContactForm from '@/components/contact/ContactForm';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Contact & Support | CSAP Cybersecurity Training',
  description: 'Get in touch with our cybersecurity experts. Support for African businesses.',
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-deep-void pt-24 pb-16">
      <Navbar/>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <section className="text-center mb-12">
          <h1 className="text-h1 font-heading font-h1 text-holographic mb-4">
            Get In Touch
          </h1>
          <p className="text-body font-body text-muted-silver max-w-2xl mx-auto">
            We're here to help. Reach out with any questions about cybersecurity training for your organization.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="glassmorphic-card p-8">
            <h2 className="text-h2 font-heading font-h2 text-holographic mb-6">
              Send Us a Message
            </h2>
            <ContactForm />
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Direct Contact */}
            <div className="glassmorphic-card p-6">
              <h3 className="text-h3 font-heading font-h3 text-holographic mb-4">
                Direct Contact
              </h3>
              <ul className="space-y-3 text-body font-body text-muted-silver">
                <li className="flex items-center">
                  <span className="mr-3">📧</span>
                  <a href="mailto:support@amaratech.com" className="hover:text-cyber-red transition-colors">
                    support@amaratech.com
                  </a>
                </li>
                <li className="flex items-center">
                  <span className="mr-3">📱</span>
                  <span>+234 (0) 800 CSAP-NOW</span>
                  <span className="ml-2 text-small text-terminal-green">(WhatsApp available)</span>
                </li>
                <li className="flex items-center">
                  <span className="mr-3">⏰</span>
                  <span>Support Hours: Mon-Fri 9AM-6PM WAT</span>
                </li>
              </ul>
            </div>

            {/* Office Locations */}
            <div className="glassmorphic-card p-6">
              <h3 className="text-h3 font-heading font-h3 text-holographic mb-4">
                Office Locations
              </h3>
              <ul className="space-y-3 text-body font-body text-muted-silver">
                <li className="flex items-center">
                  <span className="mr-3">📍</span>
                  <span>Lagos, Nigeria (HQ)</span>
                </li>
                <li className="flex items-center">
                  <span className="mr-3">📍</span>
                  <span>Accra, Ghana</span>
                </li>
                <li className="flex items-center">
                  <span className="mr-3">📍</span>
                  <span>Johannesburg, South Africa</span>
                </li>
              </ul>
            </div>

            {/* Quick FAQ */}
            <div className="glassmorphic-card p-6">
              <h3 className="text-h3 font-heading font-h3 text-holographic mb-4">
                Quick Answers
              </h3>
              <ul className="space-y-3 text-body font-body text-muted-silver">
                <li className="flex items-start">
                  <span className="mr-2 text-terminal-green">✓</span>
                  <span><strong>Onboarding:</strong> Typically 1-2 business days</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-terminal-green">✓</span>
                  <span><strong>Customization:</strong> Available for all plans</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-terminal-green">✓</span>
                  <span><strong>ROI:</strong> See results within first quarter</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-terminal-green">✓</span>
                  <span><strong>Free Trial:</strong> 14 days for all new users</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Footer/>
    </main>
  );
}