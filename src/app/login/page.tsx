import { Metadata } from 'next';
import LoginForm from '@/components/login-register/LoginForm';
import SignupForm from '@/components/login-register/SignupForm';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Login / Sign Up | CSAP Cybersecurity Training',
  description: 'Access your cybersecurity training account or create a new one.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-deep-void pt-24 pb-16">
      <Navbar/>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        {/* Header */}
        <section className="text-center mb-12">
          <h1 className="text-h1 font-heading font-h1 text-holographic mb-4">
            Login / Sign Up
          </h1>
          <p className="text-body font-body text-muted-silver">
            Access your cybersecurity training or join Africa's leading security platform
          </p>
        </section>

        {/* Tab Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Login Section */}
          <div className="glassmorphic-card p-8">
            <h2 className="text-h2 font-heading font-h2 text-holographic mb-6">
              Returning Students
            </h2>
            <p className="text-body font-body text-muted-silver mb-6">
              Welcome back! Continue your cybersecurity training journey.
            </p>
            <LoginForm />
            <div className="mt-6 pt-6 border-t border-charcoal/50">
              <p className="text-small text-muted-silver">
                Forgot your password?{' '}
                <a href="/reset-password" className="text-cyber-red hover:underline">
                  Reset it here
                </a>
              </p>
            </div>
          </div>

          {/* Signup Section */}
          <div className="glassmorphic-card p-8">
            <h2 className="text-h2 font-heading font-h2 text-holographic mb-6">
              New Students
            </h2>
            <p className="text-body font-body text-muted-silver mb-6">
              Join 12.7 million African businesses securing their digital future.
            </p>
            <SignupForm />
            <div className="mt-6 pt-6 border-t border-charcoal/50">
              <p className="text-small text-muted-silver">
                Already have an account?{' '}
                <a href="#login" className="text-cyber-red hover:underline">
                  Log in here
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Trust Signals */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="glassmorphic-card p-6">
            <div className="text-3xl mb-2">🛡️</div>
            <h3 className="text-h4 font-heading font-h4 text-holographic mb-2">
              SOC 2 Certified
            </h3>
            <p className="text-small text-muted-silver">
              Enterprise-grade security and compliance
            </p>
          </div>
          <div className="glassmorphic-card p-6">
            <div className="text-3xl mb-2">🌍</div>
            <h3 className="text-h4 font-heading font-h4 text-holographic mb-2">
              Africa-First
            </h3>
            <p className="text-small text-muted-silver">
              Support for 54 African countries
            </p>
          </div>
          <div className="glassmorphic-card p-6">
            <div className="text-3xl mb-2">📈</div>
            <h3 className="text-h4 font-heading font-h4 text-holographic mb-2">
              Proven Results
            </h3>
            <p className="text-small text-muted-silver">
              70% incident reduction with training
            </p>
          </div>
        </div>
      </div>
      <Footer/>
    </main>
  );
}