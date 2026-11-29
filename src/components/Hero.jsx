import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero({ onOpenQuote }) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-gradient-to-br from-navy-dark via-navy to-charcoal text-white pt-24 pb-16 overflow-hidden"
    >
      {/* Subtle industrial radial glow */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 75% 35%, rgba(36, 107, 254, 0.35), transparent 50%), radial-gradient(circle at 20% 80%, rgba(36, 107, 254, 0.15), transparent 45%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-6 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs sm:text-sm font-medium text-silver mb-6">
              <Sparkles className="w-4 h-4 text-electric shrink-0" />
              <span>Flexible Packaging &amp; Custom PP Woven Bags</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] text-balance">
              Packaging Innovation.
              <span className="block text-electric mt-2">Built Around Your Brand.</span>
            </h1>

            <p className="mt-5 sm:mt-6 text-base sm:text-lg text-silver/85 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Discover innovative, durable and customizable packaging solutions designed to help
              your products stand out.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 sm:gap-4">
              <a
                href="#products"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-electric hover:bg-electric-hover text-white font-semibold shadow-glow transition-all duration-200 hover:-translate-y-0.5"
              >
                Explore Our Products
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => onOpenQuote('')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold transition-all duration-200"
              >
                Get a Quote
              </button>
            </div>
          </motion.div>

          {/* Right Realistic Packaging Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15 }}
            className="lg:col-span-6 w-full"
          >
            <div className="grid grid-cols-2 gap-3.5 sm:gap-5 max-w-lg mx-auto">
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="rounded-2xl overflow-hidden bg-white/10 border border-white/15 shadow-2xl aspect-[4/5]"
              >
                <img
                  src="/images/stand-up-pouch.jpg"
                  alt="Stand-Up Pouch Packaging"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              <div className="flex flex-col gap-3.5 sm:gap-5 pt-4 sm:pt-6">
                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="rounded-2xl overflow-hidden bg-white/10 border border-white/15 shadow-2xl aspect-[4/3]"
                >
                  <img
                    src="/images/finish-holographic.jpg"
                    alt="Holographic 3D Finish Packaging"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="rounded-2xl overflow-hidden bg-white/10 border border-white/15 shadow-2xl aspect-[4/3]"
                >
                  <img
                    src="/images/pp-woven-custom.jpg"
                    alt="Custom PP Woven Bag"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
