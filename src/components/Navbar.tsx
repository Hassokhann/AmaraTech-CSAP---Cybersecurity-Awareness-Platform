"use client";

import { useState, useEffect } from "react";
import { Shield, Menu, X } from "lucide-react";
import Button from "@/ui/Button";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    // Initial check
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Program", href: "/program" },
    { name: "Pricing", href: "/pricing" },
    { name: "Contact", href: "/contact" },
    { name: "Login", href: "/login" },
  ];

  // Helper function to check if link is active
  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname?.startsWith(href);
  };

  if (!isMounted) return null;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "glassmorphic border-b border-white/10 py-3 backdrop-blur-lg"
          : "bg-transparent py-5"
      }`}
      style={{
        backgroundColor: isScrolled ? "rgba(10, 10, 20, 0.85)" : "transparent",
      }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo - Left side */}
          <Link
            href="/"
            className="flex items-center space-x-2 group z-50"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <div className="relative flex items-center">
              <div className="relative">
                <Shield className="w-8 h-8 text-cyber-red group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute inset-0 bg-cyber-red/20 blur-xl rounded-full group-hover:bg-cyber-red/30 transition-colors duration-300" />
              </div>
              <div className="ml-2">
                <span className="font-heading font-bold text-holographic text-xl tracking-tight">
                  AmaraTech
                </span>
                <span className="block text-xs text-muted-silver/70 tracking-wider">
                  CSAP Program
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Links - Center */}
          <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 items-center space-x-8">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative transition-all duration-200 text-sm font-medium group ${
                    active
                      ? "text-cyber-red font-semibold"
                      : "text-muted-silver hover:text-holographic hover:scale-105"
                  }`}
                >
                  {link.name}
                  {/* Active indicator line */}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-cyber-red transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                  {/* Active glow effect */}
                  {active && (
                    <span className="absolute inset-0 bg-cyber-red/10 blur-md rounded-full -z-10" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA Button - Right */}
          <div className="hidden lg:flex items-center space-x-4">
            <Button
              variant="primary"
              size="md"
              className="relative overflow-hidden group hover-glow"
            >
              <span className="relative z-10">Get Started</span>
              <span className="absolute inset-0 bg-gradient-to-r from-cyber-red to-cyber-red/70 transform translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
              <span className="absolute inset-0 bg-cyber-red opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300" />
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-muted-silver hover:text-holographic transition-colors duration-200 z-50"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X
                size={28}
                className="transform transition-transform duration-300 rotate-180"
              />
            ) : (
              <Menu
                size={28}
                className="transform transition-transform duration-300"
              />
            )}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="lg:hidden">
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Menu Content */}
            <div className="absolute top-full left-0 right-0 mt-2 mx-4 glassmorphic rounded-xl border border-white/10 p-6 animate-slide-down z-50 shadow-2xl">
              <div className="flex flex-col space-y-1">
                {navLinks.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`py-3 px-4 rounded-lg text-base font-medium transition-all duration-200 flex items-center ${
                        active
                          ? "text-cyber-red bg-cyber-red/5 border-l-2 border-cyber-red"
                          : "text-muted-silver hover:text-holographic hover:bg-white/5"
                      }`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {active && (
                        <span className="w-1.5 h-1.5 rounded-full bg-cyber-red mr-3 animate-pulse" />
                      )}
                      {link.name}
                      {active && (
                        <span className="ml-2 text-xs text-cyber-red/70 animate-pulse">
                          ●
                        </span>
                      )}
                    </Link>
                  );
                })}
                <div className="pt-4 mt-4 border-t border-white/10">
                  <Button
                    variant="primary"
                    size="md"
                    className="w-full justify-center group hover-glow"
                  >
                    <span className="relative z-10">Get Started</span>
                    <span className="absolute inset-0 bg-gradient-to-r from-cyber-red to-cyber-red/70 transform translate-x-full group-hover:translate-x-0 transition-transform duration-300 rounded-lg" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
