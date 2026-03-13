import React from 'react';
import { motion } from 'motion/react';
import { MapPin, ArrowRight, Phone } from 'lucide-react';
import { LOCATIONS, CONTACT_INFO } from '../constants';

export const LocationsIndex = ({ onPageChange }: { onPageChange: (page: string) => void }) => {
  return (
    <div className="pt-20">
      <section className="bg-secondary py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Areas We Serve</h1>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">Providing professional cleaning services across London's most prominent boroughs and neighborhoods.</p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {LOCATIONS.map((location) => (
              <div 
                key={location.id}
                className="group cursor-pointer"
                onClick={() => onPageChange(`location-${location.slug}`)}
              >
                <div className="relative h-96 rounded-3xl overflow-hidden mb-8 shadow-xl">
                  <img 
                    src={location.image} 
                    alt={location.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-10">
                    <div className="flex items-center space-x-2 bg-primary px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest text-white mb-4 w-fit">
                      <MapPin className="h-3 w-3" />
                      <span>London Borough</span>
                    </div>
                    <h2 className="text-3xl font-bold text-white mb-4">{location.name}</h2>
                    <p className="text-white/70 text-sm mb-6 max-w-sm">{location.description}</p>
                    <div className="flex items-center text-white font-bold group-hover:text-primary-light transition-colors">
                      Explore {location.name} <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
                
                <div className="px-4">
                  <h4 className="text-sm font-bold text-secondary uppercase tracking-widest mb-4">Neighborhoods Covered:</h4>
                  <div className="flex flex-wrap gap-2">
                    {location.neighborhoods.map((n, i) => (
                      <span key={i} className="px-3 py-1 bg-accent rounded-full text-xs font-medium text-primary">
                        {n}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-accent/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-secondary mb-6">Don't see your area?</h2>
          <p className="text-secondary/60 mb-10 max-w-xl mx-auto">We're constantly expanding our service areas. Contact us to see if we can provide cleaning services in your location.</p>
          <a 
            href={`tel:${CONTACT_INFO.phone}`}
            className="inline-flex items-center bg-secondary text-white px-8 py-4 rounded-xl font-bold hover:bg-primary transition-all shadow-xl"
          >
            <Phone className="h-5 w-5 mr-3" /> Call {CONTACT_INFO.phone}
          </a>
        </div>
      </section>
    </div>
  );
};
