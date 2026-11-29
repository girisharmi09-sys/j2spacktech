import React, { useState, useEffect } from 'react';
import { X, MessageCircle, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { allProductNames } from '../data/products';

const FINISH_OPTIONS = [
  'Glossy',
  'Matte',
  'Holographic 3D',
  'Metallic',
  'Not Decided',
];

export default function EnquiryModal({ isOpen, initialProduct, onClose }) {
  const [form, setForm] = useState({
    fullName: '',
    companyName: '',
    mobile: '',
    email: '',
    product: '',
    quantity: '',
    size: '',
    finish: 'Glossy',
    requirements: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setForm((prev) => ({
        ...prev,
        product: initialProduct || prev.product || allProductNames[0],
      }));
      setErrors({});
      setIsSubmitting(false);
    }
  }, [isOpen, initialProduct]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Full name is required.';
    }
    const digitsOnly = form.mobile.replace(/\D/g, '');
    if (!form.mobile.trim()) {
      nextErrors.mobile = 'Mobile number is required.';
    } else if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.mobile = 'Enter a valid 10–15 digit mobile number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!form.product) {
      nextErrors.product = 'Please select a product.';
    }
    return nextErrors;
  };

  const buildWhatsAppMessage = () => {
    const lines = [
      'Hello J2S Packtech,',
      'I would like to request a packaging quote:',
      '',
      `*Full Name:* ${form.fullName.trim()}`,
      form.companyName.trim() ? `*Company Name:* ${form.companyName.trim()}` : null,
      `*Mobile Number:* ${form.mobile.trim()}`,
      form.email.trim() ? `*Email Address:* ${form.email.trim()}` : null,
      `*Product:* ${form.product}`,
      form.quantity.trim() ? `*Required Quantity:* ${form.quantity.trim()}` : null,
      form.size.trim() ? `*Packaging Size:* ${form.size.trim()}` : null,
      `*Preferred Finish:* ${form.finish}`,
      form.requirements.trim() ? `*Additional Requirements:* ${form.requirements.trim()}` : null,
    ].filter(Boolean);

    return lines.join('\n');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    const message = encodeURIComponent(buildWhatsAppMessage());
    window.open(`https://wa.me/918870680732?text=${message}`, '_blank', 'noopener,noreferrer');

    setTimeout(() => {
      setIsSubmitting(false);
    }, 1200);
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-navy-dark/75 backdrop-blur-sm"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-modal-title"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.22 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full sm:max-w-2xl bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl border border-silver flex flex-col max-h-[92vh] sm:max-h-[90vh] overflow-hidden"
        >
          {/* Header */}
          <div className="bg-navy px-5 sm:px-6 py-4 sm:py-5 text-white flex items-center justify-between shrink-0">
            <div>
              <h3 id="enquiry-modal-title" className="text-lg sm:text-xl font-extrabold">
                Request a Quote
              </h3>
              <p className="text-xs sm:text-sm text-silver/80 mt-0.5">
                Share your packaging requirements and connect directly on WhatsApp.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close enquiry modal"
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Form Body */}
          <form onSubmit={handleSubmit} noValidate className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* 1. Full Name */}
              <div>
                <label htmlFor="quote-fullName" className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5">
                  Full Name *
                </label>
                <input
                  id="quote-fullName"
                  type="text"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-charcoal outline-none transition-colors ${
                    errors.fullName
                      ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                      : 'border-silver focus:border-electric focus:ring-2 focus:ring-electric/20'
                  }`}
                />
                {errors.fullName && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* 2. Company Name */}
              <div>
                <label htmlFor="quote-companyName" className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5">
                  Company Name
                </label>
                <input
                  id="quote-companyName"
                  type="text"
                  name="companyName"
                  value={form.companyName}
                  onChange={handleChange}
                  placeholder="Your business or brand"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-silver focus:border-electric focus:ring-2 focus:ring-electric/20 outline-none text-sm text-charcoal"
                />
              </div>

              {/* 3. Mobile Number */}
              <div>
                <label htmlFor="quote-mobile" className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5">
                  Mobile Number *
                </label>
                <input
                  id="quote-mobile"
                  type="tel"
                  name="mobile"
                  value={form.mobile}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-charcoal outline-none transition-colors ${
                    errors.mobile
                      ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                      : 'border-silver focus:border-electric focus:ring-2 focus:ring-electric/20'
                  }`}
                />
                {errors.mobile && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.mobile}
                  </p>
                )}
              </div>

              {/* 4. Email Address */}
              <div>
                <label htmlFor="quote-email" className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <input
                  id="quote-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-charcoal outline-none transition-colors ${
                    errors.email
                      ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                      : 'border-silver focus:border-electric focus:ring-2 focus:ring-electric/20'
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.email}
                  </p>
                )}
              </div>

              {/* 5. Select Product */}
              <div>
                <label htmlFor="quote-product" className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5">
                  Select Product *
                </label>
                <select
                  id="quote-product"
                  name="product"
                  value={form.product}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-silver bg-white focus:border-electric focus:ring-2 focus:ring-electric/20 outline-none text-sm text-charcoal"
                >
                  {allProductNames.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
                {errors.product && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.product}
                  </p>
                )}
              </div>

              {/* 6. Preferred Finish */}
              <div>
                <label htmlFor="quote-finish" className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5">
                  Preferred Finish
                </label>
                <select
                  id="quote-finish"
                  name="finish"
                  value={form.finish}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-silver bg-white focus:border-electric focus:ring-2 focus:ring-electric/20 outline-none text-sm text-charcoal"
                >
                  {FINISH_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* 7. Required Quantity */}
              <div>
                <label htmlFor="quote-quantity" className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5">
                  Required Quantity
                </label>
                <input
                  id="quote-quantity"
                  type="text"
                  name="quantity"
                  value={form.quantity}
                  onChange={handleChange}
                  placeholder="e.g. 5,000 units"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-silver focus:border-electric focus:ring-2 focus:ring-electric/20 outline-none text-sm text-charcoal"
                />
              </div>

              {/* 8. Packaging Size */}
              <div>
                <label htmlFor="quote-size" className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5">
                  Packaging Size
                </label>
                <input
                  id="quote-size"
                  type="text"
                  name="size"
                  value={form.size}
                  onChange={handleChange}
                  placeholder="e.g. 250g, 1 KG, 25 KG"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-silver focus:border-electric focus:ring-2 focus:ring-electric/20 outline-none text-sm text-charcoal"
                />
              </div>
            </div>

            {/* 9. Additional Requirements */}
            <div>
              <label htmlFor="quote-requirements" className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5">
                Additional Requirements
              </label>
              <textarea
                id="quote-requirements"
                name="requirements"
                rows={3}
                value={form.requirements}
                onChange={handleChange}
                placeholder="Tell us about printing colors, material preferences, or delivery timeline..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-silver focus:border-electric focus:ring-2 focus:ring-electric/20 outline-none text-sm text-charcoal resize-none"
              />
            </div>

            {/* Sticky-friendly Submit Button */}
            <div className="pt-2 pb-1">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-electric hover:bg-electric-hover disabled:opacity-60 text-white font-semibold text-sm sm:text-base shadow-glow transition-all duration-200"
              >
                <MessageCircle className="w-5 h-5" />
                {isSubmitting ? 'Opening WhatsApp...' : 'Send Enquiry via WhatsApp'}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
