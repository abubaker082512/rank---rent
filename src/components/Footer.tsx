import React from 'react';
import { Sparkles, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
import { CONTACT_INFO, SERVICES, LOCATIONS } from '../constants';

export const Footer = ({ onPageChange }: { onPageChange: (page: string) => void }) => {
  return (
    <footer className="bg-secondary text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center mb-6">
              <Sparkles className="h-8 w-8 text-primary-light" />
              <span className="ml-3 text-2xl font-bold tracking-tight">
                Rank & <span className="text-primary-light">Rent</span>
              </span>
            </div>
            <p className="text-white/60 mb-8 leading-relaxed">
              Premium local cleaning services for homes and businesses. We pride ourselves on reliability, quality, and customer satisfaction.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6">Our Services</h3>
            <ul className="space-y-4">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    onClick={() => onPageChange(`service-${service.slug}`)}
                    className="text-white/60 hover:text-primary-light transition-colors text-sm"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h3 className="text-lg font-bold mb-6">Locations</h3>
            <ul className="space-y-4">
              {LOCATIONS.map((location) => (
                <li key={location.id}>
                  <button
                    onClick={() => onPageChange(`location-${location.slug}`)}
                    className="text-white/60 hover:text-primary-light transition-colors text-sm"
                  >
                    Cleaning in {location.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <Phone className="h-5 w-5 text-primary-light mr-3 shrink-0" />
                <span className="text-white/60 text-sm">{CONTACT_INFO.phone}</span>
              </li>
              <li className="flex items-start">
                <Mail className="h-5 w-5 text-primary-light mr-3 shrink-0" />
                <span className="text-white/60 text-sm">{CONTACT_INFO.email}</span>
              </li>
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-primary-light mr-3 shrink-0" />
                <span className="text-white/60 text-sm">{CONTACT_INFO.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white/40 text-xs mb-4 md:mb-0">
            © {new Date().getFullYear()} Rank & Rent. All rights reserved.
          </p>
          <div className="flex space-x-6 text-xs text-white/40">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
