import React from 'react';
import { Instagram, Mail, Phone } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { flexibleProducts, wovenProducts } from '../data/products';

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-silver border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="lg:col-span-4">
            <BrandLogo light />
            <p className="mt-4 text-sm text-silver/75 leading-relaxed max-w-sm">
              Innovative, durable and customizable flexible packaging solutions and custom PP
              woven bags designed to help your products stand out.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://www.instagram.com/j2spacktech/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="J2S Packtech Instagram"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-electric border border-white/10 flex items-center justify-center text-white transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="mailto:j2spacktech@gmail.com"
                aria-label="Email J2S Packtech"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-electric border border-white/10 flex items-center justify-center text-white transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="tel:+918870680732"
                aria-label="Call J2S Packtech"
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-electric border border-white/10 flex items-center justify-center text-white transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Quick Links</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-white transition-colors">
                  Products
                </a>
              </li>
              <li>
                <a href="#finishes" className="hover:text-white transition-colors">
                  Finishes
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Flexible Packaging */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Flexible Packaging
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {flexibleProducts.map((item) => (
                <li key={item.id}>
                  <a href="#products" className="hover:text-white transition-colors">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* PP Woven Bags & Contact */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              PP Woven Bags
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {wovenProducts.map((item) => (
                <li key={item.id}>
                  <a href="#woven-bags" className="hover:text-white transition-colors">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-5 border-t border-white/10 text-xs text-silver/70 space-y-1">
              <p>Bengaluru, Karnataka – 560099, India</p>
              <p>+91 8870680732 • j2spacktech@gmail.com</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-silver/65">
          <p>© 2026 J2S Packtech. All Rights Reserved.</p>
          <p>Custom Flexible Packaging &amp; PP Woven Bags</p>
        </div>
      </div>
    </footer>
  );
}
