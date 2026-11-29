import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../sections/About';
import FlexiblePackaging from '../sections/FlexiblePackaging';
import FinishShowcase from '../components/FinishShowcase';
import PPWovenBags from '../sections/PPWovenBags';
import WhyChooseUs from '../sections/WhyChooseUs';
import Contact from '../sections/Contact';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import EnquiryModal from '../components/EnquiryModal';
import ProductDetailModal from '../components/ProductDetailModal';

export default function Home() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedProductForQuote, setSelectedProductForQuote] = useState('');
  const [detailProduct, setDetailProduct] = useState(null);

  const handleOpenQuote = (productName = '') => {
    setSelectedProductForQuote(productName);
    setQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-charcoal overflow-x-hidden">
      <Navbar onOpenQuote={handleOpenQuote} />

      <main className="flex-1">
        <Hero onOpenQuote={handleOpenQuote} />
        <About />
        <FlexiblePackaging
          onExplore={(product) => setDetailProduct(product)}
          onQuote={handleOpenQuote}
        />
        <FinishShowcase />
        <PPWovenBags
          onExplore={(product) => setDetailProduct(product)}
          onQuote={handleOpenQuote}
        />
        <WhyChooseUs />
        <Contact />
      </main>

      <Footer />
      <WhatsAppButton />

      <EnquiryModal
        isOpen={quoteModalOpen}
        initialProduct={selectedProductForQuote}
        onClose={() => setQuoteModalOpen(false)}
      />

      <ProductDetailModal
        product={detailProduct}
        onClose={() => setDetailProduct(null)}
        onQuote={handleOpenQuote}
      />
    </div>
  );
}
