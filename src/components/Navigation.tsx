"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 dark:bg-black/90 backdrop-blur-lg border-b border-foreground/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Image
              src="/logo.svg"
              alt="Carona FC Logo"
              width={32}
              height={32}
            />
            <span className="text-xl font-bold text-emerald">Carona FC</span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("hero")}
              className="text-foreground/70 hover:text-emerald transition-colors"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-foreground/70 hover:text-emerald transition-colors"
            >
              Sobre
            </button>
            <button
              onClick={() => scrollToSection("community")}
              className="text-foreground/70 hover:text-emerald transition-colors"
            >
              Comunidade
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-foreground/70 hover:text-emerald transition-colors"
            >
              Contato
            </button>
          </div>

          {/* CTA Button */}
          <button
            onClick={() => scrollToSection("contact")}
            className="bg-gradient-to-r from-robin-egg-blue to-emerald text-white px-6 py-2 rounded-full font-semibold hover:scale-105 transition-transform text-sm"
          >
            Saiba Mais
          </button>
        </div>
      </div>
    </nav>
  );
}
