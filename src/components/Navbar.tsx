import React, { useState } from 'react';
import { Menu, X, Sparkles, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

export const Navbar = ({ currentPage, onPageChange }: { currentPage: string, onPageChange: (page: string) => void }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'Services', id: 'services' },
    { name: 'Locations', id: 'locations' },
    { name: 'About', id: 'about' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-purple-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div 
            className="flex items-center cursor-pointer group"
            onClick={() => onPageChange('home')}
          >
            <div className="bg-primary p-2 rounded-lg group-hover:bg-primary-light transition-colors">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <span className="ml-3 text-xl font-bold tracking-tight text-secondary">
              Rank & <span className="text-primary">Rent</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  currentPage === item.id ? 'text-primary' : 'text-secondary/70'
                }`}
              >
                {item.name}
              </button>
            ))}
            <a
              href={`tel:${CONTACT_INFO.phone}`}
              className="flex items-center bg-secondary text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-primary transition-all shadow-lg hover:shadow-primary/20"
            >
              <Phone className="h-4 w-4 mr-2" />
              {CONTACT_INFO.phone}
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-secondary hover:text-primary transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-purple-100 animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onPageChange(item.id);
                  setIsOpen(false);
                }}
                className={`block w-full text-left px-3 py-3 rounded-md text-base font-medium ${
                  currentPage === item.id ? 'bg-accent text-primary' : 'text-secondary hover:bg-accent'
                }`}
              >
                {item.name}
              </button>
            ))}
            <a
              href={`tel:${CONTACT_INFO.phone}`}
              className="block w-full text-center bg-primary text-white px-3 py-4 rounded-md text-base font-bold mt-4"
            >
              Call Now: {CONTACT_INFO.phone}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};
