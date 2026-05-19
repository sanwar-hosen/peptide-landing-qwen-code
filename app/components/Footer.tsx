"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-surface-3">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-black font-bold text-xl">P</span>
              </div>
              <span className="text-xl font-bold">PepZen</span>
            </div>
            <p className="text-text-muted max-w-sm mb-6">
              Premium, lab-tested peptides for research purposes. Committed to purity, transparency, and scientific integrity.
            </p>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-text-muted text-sm">
                <Phone className="w-4 h-4" />
                <span>(123) 800-567-890</span>
              </div>
              <div className="flex items-center gap-2 text-text-muted text-sm">
                <Mail className="w-4 h-4" />
                <span>info@pepzen.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {["Shop", "About Us", "Lab Reports", "FAQ", "Contact"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-text-muted hover:text-primary transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-3">
              {["Privacy Policy", "Terms of Service", "Shipping Policy", "Return Policy", "COA"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-text-muted hover:text-primary transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-surface-3 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-sm">
            &copy; 2026 PepZen. All Rights Reserved. For research use only.
          </p>
          <div className="flex items-center gap-3">
            <span className="text-text-muted text-xs">Research Use Only</span>
            <span className="w-1 h-1 rounded-full bg-text-muted" />
            <span className="text-text-muted text-xs">Not for Human Consumption</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
