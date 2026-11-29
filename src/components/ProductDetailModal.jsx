import React from 'react';
import { X, CheckCircle2, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import PackagingVisual from './PackagingVisual';

export default function ProductDetailModal({ product, onClose, onQuote }) {
  if (!product) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/75 backdrop-blur-sm"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-detail-title"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-silver overflow-hidden"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-lightgrey hover:bg-silver/60 text-navy transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-5 bg-lightgrey p-4 sm:p-6 flex items-center justify-center">
              {product.image ? (
                <div className="w-full aspect-[4/3] rounded-xl overflow-hidden bg-white shadow-sm">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <PackagingVisual type={product.visualType} />
              )}
            </div>

            <div className="md:col-span-7 p-6 sm:p-8">
              <span className="text-xs font-bold uppercase tracking-wider text-electric">
                {product.category}
              </span>
              <h3 id="product-detail-title" className="mt-1 text-2xl font-extrabold text-navy">
                {product.name}
              </h3>
              <p className="mt-3 text-sm text-charcoal/80 leading-relaxed">{product.details}</p>

              <ul className="mt-5 space-y-2.5">
                {product.features?.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-charcoal">
                    <CheckCircle2 className="w-4 h-4 text-electric shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onQuote(product.name);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-electric hover:bg-electric-hover text-white text-sm font-semibold shadow-glow transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  Request a Quote
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-3 rounded-xl border border-silver text-navy text-sm font-semibold hover:bg-lightgrey transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
