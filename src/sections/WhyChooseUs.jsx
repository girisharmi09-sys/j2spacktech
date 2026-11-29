import React from 'react';
import { motion } from 'framer-motion';
import { PackageCheck, Layers, Palette, Briefcase } from 'lucide-react';

const reasons = [
  {
    icon: PackageCheck,
    title: 'Custom Packaging Solutions',
    description:
      'Tailored dimensions, structures, and branding options built around your exact product requirements.',
  },
  {
    icon: Layers,
    title: 'Multiple Packaging Formats',
    description:
      'From stand-up and spout pouches to heavy-duty PP woven bags, all under one roof.',
  },
  {
    icon: Palette,
    title: 'Variety of Finishes',
    description:
      'Choose from glossy, matte, metallic, and holographic 3D finishes to elevate shelf presence.',
  },
  {
    icon: Briefcase,
    title: 'Business-Focused Solutions',
    description:
      'Practical, durable packaging engineered for manufacturers, retailers, FMCG, and agricultural brands.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 sm:py-24 bg-lightgrey">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center"
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-electric">
            Why Choose J2S Packtech
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-navy tracking-tight text-balance">
            More Than Packaging. A Better Way to Present Your Brand.
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="bg-white p-7 rounded-2xl border border-silver/70 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-electric-light text-electric flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-navy">{item.title}</h3>
                <p className="mt-2.5 text-sm text-charcoal/75 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
