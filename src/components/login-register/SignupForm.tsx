// /src/components/SignupForm.tsx
// 'use client';

// import { useState } from 'react';

// export default function SignupForm() {
//   const [formData, setFormData] = useState({
//     email: '',
//     password: '',
//     confirmPassword: '',
//   });
//   const [agreeToTerms, setAgreeToTerms] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsLoading(true);
    
//     // Simulate API call
//     await new Promise(resolve => setTimeout(resolve, 1500));
    
//     setIsLoading(false);
//     // Redirect to portal
//   };

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-6">
//       <div>
//         <label htmlFor="signup-email" className="block text-small font-button text-muted-silver mb-2">
//           Email
//         </label>
//         <input
//           type="email"
//           id="signup-email"
//           name="email"
//           value={formData.email}
//           onChange={handleChange}
//           required
//           className="w-full px-4 py-3 bg-charcoal/50 border border-charcoal/50 rounded-lg text-body font-body text-holographic focus:outline-none focus:border-cyber-red focus:ring-1 focus:ring-cyber-red transition-colors"
//           placeholder="you@company.com"
//         />
//       </div>

//       <div>
//         <label htmlFor="signup-password" className="block text-small font-button text-muted-silver mb-2">
//           Password
//         </label>
//         <input
//           type="password"
//           id="signup-password"
//           name="password"
//           value={formData.password}
//           onChange={handleChange}
//           required
//           minLength={8}
//           className="w-full px-4 py-3 bg-charcoal/50 border border-charcoal/50 rounded-lg text-body font-body text-holographic focus:outline-none focus:border-cyber-red focus:ring-1 focus:ring-cyber-red transition-colors"
//           placeholder="••••••••"
//         />
//         <p className="mt-1 text-xs text-muted-silver">Minimum 8 characters</p>
//       </div>

//       <div>
//         <label htmlFor="confirm-password" className="block text-small font-button text-muted-silver mb-2">
//           Confirm Password
//         </label>
//         <input
//           type="password"
//           id="confirm-password"
//           name="confirmPassword"
//           value={formData.confirmPassword}
//           onChange={handleChange}
//           required
//           className="w-full px-4 py-3 bg-charcoal/50 border border-charcoal/50 rounded-lg text-body font-body text-holographic focus:outline-none focus:border-cyber-red focus:ring-1 focus:ring-cyber-red transition-colors"
//           placeholder="••••••••"
//         />
//       </div>

//       <label className="flex items-start space-x-2 cursor-pointer">
//         <input
//           type="checkbox"
//           checked={agreeToTerms}
//           onChange={(e) => setAgreeToTerms(e.target.checked)}
//           required
//           className="w-4 h-4 mt-1 text-cyber-red bg-charcoal border-charcoal rounded focus:ring-cyber-red focus:ring-2"
//         />
//         <span className="text-small font-body text-muted-silver">
//           I agree to the{' '}
//           <a href="/legal/terms" className="text-cyber-red hover:underline">
//             Terms & Conditions
//           </a>{' '}
//           and{' '}
//           <a href="/legal/privacy" className="text-cyber-red hover:underline">
//             Privacy Policy
//           </a>
//         </span>
//       </label>

//       <button
//         type="submit"
//         disabled={isLoading || !agreeToTerms}
//         className="w-full py-3 px-6 bg-cyber-red text-holographic font-button rounded-lg hover:bg-cyber-red/90 hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
//       >
//         {isLoading ? 'CREATING ACCOUNT...' : 'CREATE ACCOUNT'}
//       </button>
//     </form>
//   );
// }