import { useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { ContactFooter } from './components/ContactFooter';
import { EmiratesCoverage } from './components/EmiratesCoverage';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MediaShowcase } from './components/MediaShowcase';
import { ServicesSection } from './components/ServicesSection';
import { BookingServiceType } from './data/tarishData';

export default function App() {
  const [preferredServiceType, setPreferredServiceType] = useState<BookingServiceType>('carlift');
  const [preferredFromEmirateId, setPreferredFromEmirateId] = useState<string>('dubai');

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceForBooking = (serviceType: BookingServiceType) => {
    setPreferredServiceType(serviceType);
    scrollToBooking();
  };

  const handleBookFromEmirate = (emirateId: string) => {
    setPreferredFromEmirateId(emirateId);
    scrollToBooking();
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Header />
      <main>
        <Hero onQuickBookCarlift={() => handleSelectServiceForBooking('carlift')} />
        <ServicesSection onSelectServiceForBooking={handleSelectServiceForBooking} />
        <MediaShowcase />
        <EmiratesCoverage onBookFromEmirate={handleBookFromEmirate} />
        <BookingSection
          preferredServiceType={preferredServiceType}
          preferredFromEmirateId={preferredFromEmirateId}
        />
        <ContactFooter />
      </main>
      <FloatingWhatsApp />
    </div>
  );
}
