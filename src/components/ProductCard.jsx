import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MessageSquare } from 'lucide-react';
import PackagingVisual from './PackagingVisual';

export default function ProductCard({
  product,
  onExplore,
  onQuote,
  exploreLabel = 'View Details',
  quoteLabel = 'Request a Quote',
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45 }}
      className="group bg-white rounded-2xl border border-silver/70 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1.5 flex flex-col overflow-hidden"
    >
      <div className="p-3 pb-0">
        {product.image ? (
          <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-lightgrey">
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          </div>
        ) : (
          <PackagingVisual type={product.visualType} />
        )}
      </div>

      <div className="p-5 sm:p-6 flex-1 flex flex-col">
        <span className="text-[11px] font-bold uppercase tracking-wider text-electric">
          {product.category}
        </span>
        <h3 className="mt-1.5 text-lg sm:text-xl font-bold text-navy group-hover:text-electric transition-colors">
          {product.name}
        </h3>
        <p className="mt-2 text-sm text-charcoal/75 leading-relaxed flex-1">
          {product.shortDescription}
        </p>

        <div className="mt-5 pt-4 border-t border-silver/60 flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={() => onExplore(product)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-silver text-navy text-sm font-semibold hover:border-navy hover:bg-lightgrey transition-colors"
          >
            {exploreLabel}
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </button>
          <button
            type="button"
            onClick={() => onQuote(product.name)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-navy hover:bg-electric text-white text-sm font-semibold transition-colors"
          >
            <MessageSquare className="w-4 h-4 shrink-0" />
            {quoteLabel}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
