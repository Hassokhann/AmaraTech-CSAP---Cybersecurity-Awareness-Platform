// // /src/components/LoginForm.tsx
// 'use client';

// import { useState } from 'react';

// export default function LoginForm() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [rememberMe, setRememberMe] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsLoading(true);
    
//     // Simulate API call
//     await new Promise(resolve => setTimeout(resolve, 1500));
    
//     setIsLoading(false);
//     // Redirect handled by Portal Team
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-6">
//       <div>
//         <label htmlFor="login-email" className="block text-small font-button text-muted-silver mb-2">
//           Email
//         </label>
//         <input
//           type="email"
//           id="login-email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//           className="w-full px-4 py-3 bg-charcoal/50 border border-charcoal/50 rounded-lg text-body font-body text-holographic focus:outline-none focus:border-cyber-red focus:ring-1 focus:ring-cyber-red transition-colors"
//           placeholder="student@company.com"
//         />
//       </div>

//       <div>
//         <label htmlFor="login-password" className="block text-small font-button text-muted-silver mb-2">
//           Password
//         </label>
//         <input
//           type="password"
//           id="login-password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//           className="w-full px-4 py-3 bg-charcoal/50 border border-charcoal/50 rounded-lg text-body font-body text-holographic focus:outline-none focus:border-cyber-red focus:ring-1 focus:ring-cyber-red transition-colors"
//           placeholder="••••••••"
//         />
//       </div>

//       <div className="flex items-center justify-between">
//         <label className="flex items-center space-x-2 cursor-pointer">
//           <input
//             type="checkbox"
//             checked={rememberMe}
//             onChange={(e) => setRememberMe(e.target.checked)}
//             className="w-4 h-4 text-cyber-red bg-charcoal border-charcoal rounded focus:ring-cyber-red focus:ring-2"
//           />
//           <span className="text-small font-body text-muted-silver">Remember Me</span>
//         </label>
//         <a href="/forgot-password" className="text-small text-cyber-red hover:underline">
//           Forgot Password?
//         </a>
//       </div>

//       <button
//         type="submit"
//         disabled={isLoading}
//         className="w-full py-3 px-6 bg-cyber-red text-holographic font-button rounded-lg hover:bg-cyber-red/90 hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
//       >
//         {isLoading ? 'LOGGING IN...' : 'LOGIN'}
//       </button>
//     </form>
//   );
// }