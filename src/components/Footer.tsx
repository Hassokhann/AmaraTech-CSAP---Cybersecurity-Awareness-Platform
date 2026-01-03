import { Shield, Linkedin, Twitter, Facebook, Instagram } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const footerLinks = {
    Product: [
      { name: "Program", href: "/program" },
      { name: "Pricing", href: "/pricing" },
      { name: "Features", href: "/program#features" },
      { name: "Demo", href: "/#demo" },
    ],
    Company: [
      { name: "About", href: "/about" },
      { name: "Careers", href: "/careers" },
      { name: "Press", href: "/press" },
      { name: "Contact", href: "/contact" },
    ],
    Legal: [
      { name: "Privacy Policy", href: "/legal/privacy" },
      { name: "Terms of Service", href: "/legal/terms" },
      { name: "Cookie Policy", href: "/legal/cookies" },
    ],
    Support: [
      { name: "Help Center", href: "/support" },
      { name: "Documentation", href: "/docs" },
      { name: "System Status", href: "/status" },
      { name: "support@amaratech.com", href: "mailto:support@amaratech.com" },
    ],
  };

  const socialLinks = [
    { icon: Linkedin, href: "https://linkedin.com/company/amaratech" },
    { icon: Twitter, href: "https://twitter.com/amaratech" },
    { icon: Facebook, href: "https://facebook.com/amaratech" },
    { icon: Instagram, href: "https://instagram.com/amaratech" },
  ];

  return (
    <footer className="bg-charcoal border-t border-white/10 mt-20">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <Shield className="w-10 h-10 text-cyber-red" />
              <div>
                <span className="font-heading font-bold text-holographic text-2xl tracking-tight">
                  AmaraTech CSAP
                </span>
                <span className="block text-sm text-muted-silver/70">
                  Securing Africa's Digital Future
                </span>
              </div>
            </div>
            <p className="text-muted-silver/80 text-sm max-w-md leading-relaxed">
              Africa's leading cybersecurity awareness platform. Training 12.7
              million businesses across 54 African countries to protect against
              digital threats.
            </p>
          </div>

          {/* Links Grid */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-heading font-semibold text-holographic text-lg mb-4">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-muted-silver/70 hover:text-cyber-red hover:underline text-sm transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 my-8" />

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-muted-silver/60 text-sm text-center md:text-left mb-4 md:mb-0">
            © {new Date().getFullYear()} AmaraTech IT Solutions. All rights
            reserved.
            <span className="mx-2">•</span>
            Lagos, Nigeria | Accra, Ghana | Johannesburg, South Africa
          </div>

          <div className="flex items-center space-x-4">
            {socialLinks.map((social) => (
              <a
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-silver/70 hover:text-cyber-red hover:scale-110 transition-all duration-200"
              >
                <social.icon size={20} />
              </a>
            ))}
          </div>
        </div>

        {/* Africa Badge */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-charcoal/50 border border-white/10">
            <span className="text-xs text-muted-silver/70">
              🌍 Serving 54 African countries • Support in UTC+0 to UTC+3
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
