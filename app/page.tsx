import Hero from './components/Hero';
import InvestmentInstruments from './components/Instruments';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Contact from './components/Contact';

// Halaman utama / (Beranda).
// Layout (Navigation dan Footer) di-handle oleh app/layout.tsx
export default function Home() {
  return (
    <main className="bg-gradient-to-br from-slate-50 to-blue-50">
      <Hero />
      <InvestmentInstruments />
      <Services />
      <WhyChooseUs />
      <Contact />
    </main>
  );
}