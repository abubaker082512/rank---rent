import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { ServicesIndex } from './pages/ServicesIndex';
import { LocationsIndex } from './pages/LocationsIndex';
import { ServiceDetail } from './pages/ServiceDetail';
import { LocationDetail } from './pages/LocationDetail';
import { SERVICES, LOCATIONS } from './constants';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    if (currentPage === 'home') return <Home onPageChange={setCurrentPage} />;
    if (currentPage === 'about') return <About />;
    if (currentPage === 'contact') return <Contact />;
    if (currentPage === 'services') return <ServicesIndex onPageChange={setCurrentPage} />;
    if (currentPage === 'locations') return <LocationsIndex onPageChange={setCurrentPage} />;

    // Dynamic Service Pages
    if (currentPage.startsWith('service-')) {
      const slug = currentPage.replace('service-', '');
      const service = SERVICES.find(s => s.slug === slug);
      if (service) return <ServiceDetail service={service} onPageChange={setCurrentPage} />;
    }

    // Dynamic Location Pages
    if (currentPage.startsWith('location-')) {
      const slug = currentPage.replace('location-', '');
      const location = LOCATIONS.find(l => l.slug === slug);
      if (location) return <LocationDetail location={location} onPageChange={setCurrentPage} />;
    }

    return <Home onPageChange={setCurrentPage} />;
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar currentPage={currentPage} onPageChange={setCurrentPage} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer onPageChange={setCurrentPage} />
    </div>
  );
}
