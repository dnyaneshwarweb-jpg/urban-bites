"use client";

import { useState } from "react";
import { Menu, X, Coffee } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "About", href: "#about" },
    { name: "Menu", href: "#menu" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <nav className="mx-auto max-w-7xl px-6">
        <div className="mt-4 flex h-16 items-center justify-between rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md px-6">
          
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2 text-white"
          >
            <Coffee size={24} />
            <span className="text-xl font-semibold tracking-wide">
              Urban Bites
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-white/80 transition hover:text-white"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button className="rounded-full bg-white px-5 py-2 text-sm font-medium text-black transition hover:scale-105">
              Reserve Table
            </button>
          </div>

          {/* Mobile Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="mt-3 rounded-2xl border border-white/10 bg-black/95 backdrop-blur-xl p-6 md:hidden">
            <div className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-white/80 hover:text-white transition"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}

              <button className="mt-2 rounded-full bg-white px-5 py-3 text-black font-medium">
                Reserve Table
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}