import React from 'react';
import { motion } from 'framer-motion';
import { flexibleProducts } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function FlexiblePackaging({ onExplore, onQuote }) {
  return (
    <section id="products" className="py-20 sm:py-24 bg-lightgrey">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto text-center"
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-electric">
            Flexible Packaging
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
            Our Flexible Packaging Solutions
          </h2>
          <p className="mt-4 text-base sm:text-lg text-charcoal/75">
            Explore versatile packaging formats designed for different industries and product
            requirements.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {flexibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onExplore={onExplore}
              onQuote={onQuote}
              exploreLabel="Explore Details"
              quoteLabel="Request a Quote"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
