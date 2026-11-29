import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Instagram, MessageCircle, ExternalLink } from 'lucide-react';

const ADDRESS =
  '3rd Floor, ASR Avenue, off Hosa Road, Kasavanahalli, Choodasandra, Bengaluru, K.G.Cudasandra, Karnataka – 560099, India.';
const MAPS_SEARCH_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  'J2S Packtech ' + ADDRESS
)}`;

export default function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto text-center"
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-electric">
            Get In Touch
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-navy tracking-tight text-balance">
            Let&apos;s Create the Right Packaging for Your Business.
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Details Card */}
          <div className="lg:col-span-7 bg-lightgrey border border-silver/70 rounded-3xl p-6 sm:p-10 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-extrabold text-navy">J2S PACKTECH</h3>
              <p className="mt-1 text-sm text-charcoal/70">
                Flexible Packaging Solutions &amp; Custom PP Woven Bags
              </p>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white border border-silver flex items-center justify-center shrink-0 text-electric">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-navy/60">
                      Address
                    </div>
                    <p className="mt-1 text-sm sm:text-base text-charcoal leading-relaxed">
                      {ADDRESS}
                    </p>
                    <a
                      href={MAPS_SEARCH_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-2 text-xs font-semibold text-electric hover:underline"
                    >
                      Open in Google Maps
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white border border-silver flex items-center justify-center shrink-0 text-electric">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-navy/60">
                      Phone
                    </div>
                    <a
                      href="tel:+918870680732"
                      className="mt-1 block text-base font-semibold text-navy hover:text-electric transition-colors"
                    >
                      8870680732
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white border border-silver flex items-center justify-center shrink-0 text-electric">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-navy/60">
                      Email
                    </div>
                    <a
                      href="mailto:j2spacktech@gmail.com"
                      className="mt-1 block text-base font-semibold text-navy hover:text-electric transition-colors"
                    >
                      j2spacktech@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white border border-silver flex items-center justify-center shrink-0 text-electric">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-navy/60">
                      Instagram
                    </div>
                    <a
                      href="https://www.instagram.com/j2spacktech/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-base font-semibold text-navy hover:text-electric transition-colors"
                    >
                      @j2spacktech
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Action Buttons Card */}
          <div className="lg:col-span-5 bg-navy text-white rounded-3xl p-6 sm:p-10 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-electric">
                Direct Channels
              </span>
              <h3 className="mt-2 text-2xl font-extrabold">Connect With Our Team</h3>
              <p className="mt-3 text-sm text-silver/80 leading-relaxed">
                Reach out directly via phone, WhatsApp, or email for custom packaging quotes,
                sample requests, and business enquiries.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
              <a
                href="tel:+918870680732"
                className="flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-electric" />
                Call Now
              </a>
              <a
                href="mailto:j2spacktech@gmail.com"
                className="flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm transition-colors"
              >
                <Mail className="w-4 h-4 text-electric" />
                Email Us
              </a>
              <a
                href="https://wa.me/918870680732"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
              <a
                href="https://www.instagram.com/j2spacktech/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-electric hover:bg-electric-hover text-white font-semibold text-sm shadow-glow transition-colors"
              >
                <Instagram className="w-4 h-4" />
                Follow on Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
