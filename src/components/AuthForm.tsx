'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

type AuthMode = 'login' | 'signup';

export default function AuthForm() {
  const [mode, setMode] = useState<AuthMode>('login');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [rememberMe, setRememberMe] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsLoading(false);
    
    // Reset form
    setFormData({ email: '', password: '', confirmPassword: '' });
    if (mode === 'login') setRememberMe(false);
    else setAgreeToTerms(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const toggleMode = () => {
    const newMode = mode === 'login' ? 'signup' : 'login';
    setMode(newMode);
    setFormData({ email: '', password: '', confirmPassword: '' });
    setRememberMe(false);
    setAgreeToTerms(false);
    setShowPassword(false);
  };

  const isFormValid = () => {
    if (mode === 'login') {
      return formData.email && formData.password;
    } else {
      return (
        formData.email &&
        formData.password &&
        formData.confirmPassword &&
        formData.password === formData.confirmPassword &&
        agreeToTerms
      );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md mx-auto"
    >
      {/* Glassmorphic Card */}
      <div className="relative bg-gradient-to-br from-charcoal/90 via-deep-void/80 to-charcoal/90 backdrop-blur-xl border border-charcoal/50 rounded-2xl shadow-2xl overflow-hidden">
        
        {/* Animated Header */}
        <div className="relative p-6 border-b border-charcoal/50">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-16 h-16 border-2 border-cyber-red/30 rounded-full flex items-center justify-center">
                <div className="w-10 h-14 border-2 border-cyber-red rounded-t-lg relative">
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-5 h-5 border-2 border-cyber-red rounded-full bg-deep-void" />
                </div>
              </div>
              <div className="absolute -inset-2 border-2 border-cyber-red/20 rounded-full animate-ping" />
            </div>
          </div>

          {/* Mode Tabs */}
          <div className="flex space-x-2 bg-deep-void/30 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`flex-1 py-3 px-4 text-center font-button rounded-lg transition-all duration-300 ${
                mode === 'login'
                  ? 'bg-cyber-red text-holographic shadow-lg'
                  : 'text-muted-silver hover:text-holographic hover:bg-charcoal/50'
              }`}
            >
              🔐 Login
            </button>
            <button
              type="button"
              onClick={() => setMode('signup')}
              className={`flex-1 py-3 px-4 text-center font-button rounded-lg transition-all duration-300 ${
                mode === 'signup'
                  ? 'bg-cyber-red text-holographic shadow-lg'
                  : 'text-muted-silver hover:text-holographic hover:bg-charcoal/50'
              }`}
            >
              🚀 Sign Up
            </button>
          </div>
        </div>

        {/* Form Content */}
        <div className="p-6">
          <motion.div
            key={mode}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Form Header */}
            <div className="mb-6 text-center">
              <h2 className="text-xl font-heading font-bold text-holographic mb-2">
                {mode === 'login' ? 'Welcome Back' : 'Join CSAP'}
              </h2>
              <p className="text-sm text-muted-silver">
                {mode === 'login'
                  ? 'Enter your credentials to continue'
                  : 'Start securing your digital future'}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label className="block text-sm font-button text-muted-silver mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-charcoal/50 border border-charcoal/50 rounded-lg text-body font-body text-holographic focus:outline-none focus:border-cyber-red focus:ring-2 focus:ring-cyber-red/20 transition-all duration-300"
                  placeholder="name@company.com"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-button text-muted-silver mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    minLength={mode === 'signup' ? 8 : 1}
                    className="w-full px-4 py-3 bg-charcoal/50 border border-charcoal/50 rounded-lg text-body font-body text-holographic focus:outline-none focus:border-cyber-red focus:ring-2 focus:ring-cyber-red/20 transition-all duration-300 pr-12"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-muted-silver hover:text-holographic transition-colors"
                  >
                    {showPassword ? '👁️' : '👁️‍🗨️'}
                  </button>
                </div>
                {mode === 'signup' && (
                  <p className="mt-1 text-xs text-muted-silver">Minimum 8 characters</p>
                )}
              </div>

              {/* Confirm Password (Signup only) */}
              {mode === 'signup' && (
                <div>
                  <label className="block text-sm font-button text-muted-silver mb-2">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-charcoal/50 border border-charcoal/50 rounded-lg text-body font-body text-holographic focus:outline-none focus:border-cyber-red focus:ring-2 focus:ring-cyber-red/20 transition-all duration-300"
                    placeholder="••••••••"
                  />
                  {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                    <p className="mt-1 text-xs text-cyber-red">Passwords do not match</p>
                  )}
                </div>
              )}

              {/* Options */}
              {mode === 'login' ? (
                <div className="flex items-center justify-between">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <div className={`w-5 h-5 border rounded flex items-center justify-center transition-all duration-300 ${
                      rememberMe ? 'bg-cyber-red border-cyber-red' : 'border-charcoal hover:border-cyber-red'
                    }`}>
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="sr-only"
                      />
                      {rememberMe && <span className="text-xs text-holographic">✓</span>}
                    </div>
                    <span className="text-sm text-muted-silver">Remember me</span>
                  </label>
                  <a href="/forgot-password" className="text-sm text-cyber-red hover:underline">
                    Forgot password?
                  </a>
                </div>
              ) : (
                <label className="flex items-start space-x-2 cursor-pointer">
                  <div className={`w-5 h-5 border rounded flex items-center justify-center transition-all duration-300 mt-0.5 ${
                    agreeToTerms ? 'bg-cyber-red border-cyber-red' : 'border-charcoal hover:border-cyber-red'
                  }`}>
                    <input
                      type="checkbox"
                      checked={agreeToTerms}
                      onChange={(e) => setAgreeToTerms(e.target.checked)}
                      required
                      className="sr-only"
                    />
                    {agreeToTerms && <span className="text-xs text-holographic">✓</span>}
                  </div>
                  <span className="text-sm text-muted-silver">
                    I agree to the{' '}
                    <a href="/legal/terms" className="text-cyber-red hover:underline">Terms</a>{' '}
                    and{' '}
                    <a href="/legal/privacy" className="text-cyber-red hover:underline">Privacy Policy</a>
                  </span>
                </label>
              )}

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isLoading || !isFormValid()}
                whileHover={isFormValid() && !isLoading ? { scale: 1.02 } : {}}
                whileTap={isFormValid() && !isLoading ? { scale: 0.98 } : {}}
                className={`w-full py-3 px-6 rounded-lg font-button text-base transition-all duration-300 ${
                  isFormValid() && !isLoading
                    ? 'bg-cyber-red text-holographic hover:bg-cyber-red/90 shadow-lg hover:shadow-xl'
                    : 'bg-charcoal text-muted-silver cursor-not-allowed'
                }`}
              >
                {isLoading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin h-5 w-5 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    {mode === 'login' ? 'LOGGING IN...' : 'CREATING ACCOUNT...'}
                  </span>
                ) : (
                  <span className="flex items-center justify-center">
                    {mode === 'login' ? '🔓 LOGIN' : '🚀 CREATE ACCOUNT'}
                  </span>
                )}
              </motion.button>
            </form>

            {/* Mode Toggle */}
            <div className="mt-6 pt-6 border-t border-charcoal/50 text-center">
              <p className="text-sm text-muted-silver">
                {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
                <button
                  type="button"
                  onClick={toggleMode}
                  className="text-cyber-red hover:text-cyber-red/80 font-button hover:underline transition-colors"
                >
                  {mode === 'login' ? 'Sign up here' : 'Login here'}
                </button>
              </p>
            </div>
          </motion.div>
        </div>

        {/* Security Badges */}
        <div className="p-4 bg-deep-void/50 border-t border-charcoal/50">
          <div className="flex justify-center space-x-6">
            <div className="text-center">
              <div className="text-lg mb-1">🛡️</div>
              <div className="text-xs text-muted-silver">SOC 2</div>
            </div>
            <div className="text-center">
              <div className="text-lg mb-1">🔒</div>
              <div className="text-xs text-muted-silver">AES-256</div>
            </div>
            <div className="text-center">
              <div className="text-lg mb-1">🌍</div>
              <div className="text-xs text-muted-silver">54 Countries</div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}