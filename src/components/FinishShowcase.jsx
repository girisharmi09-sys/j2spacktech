import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { finishes } from '../data/finishes';

function FinishSampleVisual({ finish }) {
  return (
    <div className="relative w-full aspect-[4/3] sm:h-80 rounded-2xl bg-navy-dark/90 border border-white/10 overflow-hidden">
      <motion.img
        key={finish.id}
        src={finish.image}
        alt={finish.name}
        loading="lazy"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="w-full h-full object-cover"
      />
    </div>
  );
}

export default function FinishShowcase() {
  const [activeFinish, setActiveFinish] = useState(finishes[0]);

  return (
    <section id="finishes" className="py-20 sm:py-24 bg-navy text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto text-center"
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-electric">
            Surface Finishes
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight">
            Finishes That Make Your Packaging Stand Out.
          </h2>
        </motion.div>

        {/* Horizontal Interactive Tabs */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {finishes.map((finish) => {
            const isActive = activeFinish.id === finish.id;
            return (
              <button
                key={finish.id}
                type="button"
                onClick={() => setActiveFinish(finish)}
                onMouseEnter={() => setActiveFinish(finish)}
                className={`text-left p-4 sm:p-5 rounded-2xl border transition-all duration-200 ${
                  isActive
                    ? 'bg-white/10 border-electric shadow-glow'
                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-electric">
                    {finish.badge}
                  </span>
                  <Sparkles className={`w-4 h-4 ${isActive ? 'text-electric' : 'text-silver/40'}`} />
                </div>
                <h3 className="mt-2 text-base sm:text-lg font-bold text-white">{finish.name}</h3>
                <p className="mt-1 text-xs text-silver/75">{finish.tagline}</p>
              </button>
            );
          })}
        </div>

        {/* Active Finish Preview */}
        <div className="mt-8 bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <FinishSampleVisual finish={activeFinish} />
          </div>

          <div className="lg:col-span-7">
            <span className="inline-block px-3 py-1 rounded-full bg-electric/20 text-electric text-xs font-bold uppercase tracking-wider">
              {activeFinish.badge}
            </span>
            <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold text-white">
              {activeFinish.name}
            </h3>
            <p className="mt-3 text-base text-silver/85 leading-relaxed">
              {activeFinish.description}
            </p>

            <ul className="mt-6 space-y-3">
              {activeFinish.highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm sm:text-base text-silver">
                  <span className="w-6 h-6 rounded-full bg-electric/20 text-electric flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
