import React from 'react';
import { motion } from 'framer-motion';
import { wovenSizes, wovenProducts } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function PPWovenBags({ onExplore, onQuote }) {
  return (
    <section id="woven-bags" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center"
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-electric">
            Industrial &amp; Bulk Packaging
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
            Strong, Reliable &amp; Customizable PP Woven Bags
          </h2>
          <p className="mt-4 text-base sm:text-lg text-charcoal/75">
            Explore versatile PP woven packaging solutions designed to meet different storage,
            transportation and business requirements.
          </p>
        </motion.div>

        {/* 5 Bag Sizes Proportional Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="mt-14 bg-lightgrey border border-silver/70 rounded-3xl p-6 sm:p-10"
        >
          <div className="text-center mb-8">
            <h3 className="text-lg font-bold text-navy">Available Capacity Range</h3>
            <p className="text-sm text-charcoal/70 mt-1">
              Proportional woven polypropylene sacks from 5 KG to 50 KG
            </p>
          </div>

          <div className="flex flex-wrap items-end justify-center gap-4 sm:gap-6 lg:gap-8 pt-4">
            {wovenSizes.map((bag) => (
              <div key={bag.weight} className="flex flex-col items-center group">
                <div
                  className={`${bag.widthClass} ${bag.heightClass} rounded-xl bg-gradient-to-b from-white via-lightgrey to-silver/70 border border-silver shadow-card group-hover:shadow-card-hover group-hover:-translate-y-1.5 transition-all duration-300 woven-pattern p-3 flex flex-col items-center justify-between relative`}
                >
                  {/* Top stitched seam */}
                  <div className="w-full h-1.5 border-b-2 border-dashed border-electric/70" />

                  {/* Printed center badge */}
                  <div className="w-full py-2 px-1.5 rounded-lg bg-navy text-white text-center shadow-sm">
                    <div className="text-[9px] font-semibold tracking-widest text-silver/80 uppercase">
                      J2S
                    </div>
                    <div className="text-sm sm:text-base font-extrabold text-white">
                      {bag.weight}
                    </div>
                  </div>

                  {/* Bottom fold */}
                  <div className="w-full h-2 rounded-b bg-navy/10" />
                </div>

                <span className="mt-3 text-sm font-bold text-navy">{bag.weight}</span>
                <span className="text-xs text-charcoal/65">{bag.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 4 PP Woven Bag Product Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {wovenProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onExplore={onExplore}
              onQuote={onQuote}
              exploreLabel="View Details"
              quoteLabel="Get a Quote"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
