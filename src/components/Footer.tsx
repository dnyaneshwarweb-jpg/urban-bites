"use client";

import {
  Coffee,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-white/10 bg-zinc-950"
    >
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <Coffee className="h-7 w-7 text-yellow-500" />

              <h3 className="text-2xl font-bold">
                Urban Bites
              </h3>
            </div>

            <p className="leading-relaxed text-white/60">
              Experience handcrafted coffee, delicious meals,
              and a warm atmosphere designed for memorable
              moments.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-5 text-lg font-semibold">
              Quick Links
            </h4>

            <ul className="space-y-3 text-white/60">
              <li>
                <a href="#" className="hover:text-white transition">
                  Home
                </a>
              </li>

              <li>
                <a href="#about" className="hover:text-white transition">
                  About
                </a>
              </li>

              <li>
                <a href="#menu" className="hover:text-white transition">
                  Menu
                </a>
              </li>

              <li>
                <a href="#gallery" className="hover:text-white transition">
                  Gallery
                </a>
              </li>

              <li>
                <a href="#reservation" className="hover:text-white transition">
                  Reservation
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-5 text-lg font-semibold">
              Contact
            </h4>

            <div className="space-y-4 text-white/60">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1" />
                <span>
                  Mumbai, Maharashtra,
                  India
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} />
                <span>+91 98765 43210</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={18} />
                <span>hello@urbanbites.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row">
            <p className="text-white/50">
              © 2026 Urban Bites. All Rights Reserved.
            </p>

            <p className="text-white/50">
              Designed & Developed by{" "}
              <span className="font-semibold text-yellow-500">
                DnyanuX
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}