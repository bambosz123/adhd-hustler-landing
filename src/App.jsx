import { useState } from 'react';
import Hero from './components/Hero';
import DashboardReveal from './components/DashboardReveal';
import BentoFeatures from './components/BentoFeatures';
import HowItWorks from './components/HowItWorks';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import CheckoutModal from './components/CheckoutModal';

export default function App() {
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      <Hero onCheckout={() => setCheckoutOpen(true)} />
      <DashboardReveal />
      <BentoFeatures />
      <HowItWorks />
      <CTASection onCheckout={() => setCheckoutOpen(true)} />
      <Footer />
      <CheckoutModal isOpen={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    </div>
  );
}
