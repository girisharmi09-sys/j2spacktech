import React from 'react';
import { motion } from 'framer-motion';
import { Sliders, ShieldCheck, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Sliders,
    title: 'Customization',
    description:
      'Packaging solutions designed around your business and product requirements.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Focus',
    description:
      'Packaging designed with attention to durability, functionality and presentation.',
  },
  {
    icon: Sparkles,
    title: 'Innovative Solutions',
    description:
      'Modern packaging options with multiple finishes, styles and customization possibilities.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center"
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-electric">
            About J2S Packtech
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-navy tracking-tight text-balance">
            Packaging Solutions That Move Businesses Forward.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-charcoal/75 leading-relaxed">
            At J2S Packtech, we focus on delivering innovative and customizable packaging
            solutions that meet the evolving needs of modern businesses. From flexible packaging
            to custom PP woven bags, our solutions combine functionality, quality and visual
            appeal to help brands create a lasting impression.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="p-8 rounded-2xl bg-lightgrey border border-silver/60 hover:border-electric/40 hover:bg-white hover:shadow-card-hover transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-navy text-white flex items-center justify-center shadow-md mb-5">
                  <Icon className="w-6 h-6 text-electric" />
                </div>
                <h3 className="text-xl font-bold text-navy">{item.title}</h3>
                <p className="mt-3 text-sm sm:text-base text-charcoal/75 leading-relaxed">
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
