import React from 'react';
import { motion } from 'motion/react';
import { MapPin, CheckCircle2, ArrowLeft, Phone, Star } from 'lucide-react';
import { LeadForm } from '../components/LeadForm';
import { Location } from '../types';
import { CONTACT_INFO, SERVICES } from '../constants';

export const LocationDetail = ({ location, onPageChange }: { location: Location, onPageChange: (page: string) => void }) => {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-secondary py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img src={location.image} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/80 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <button 
            onClick={() => onPageChange('locations')}
            className="flex items-center text-primary-light font-bold mb-8 hover:underline"
          >
            <ArrowLeft className="h-4 w-4 mr-2" /> All Locations
          </button>
          <div className="flex items-center space-x-2 bg-primary/20 backdrop-blur-md border border-primary/30 w-fit px-4 py-1.5 rounded-full mb-6">
            <MapPin className="h-4 w-4 text-primary-light" />
            <span className="text-primary-light font-bold text-xs uppercase tracking-widest">Local Service Area</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">Cleaning Services in {location.name}</h1>
          <p className="text-xl text-white/70 max-w-2xl leading-relaxed">{location.description}</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-secondary mb-8">Trusted Local Cleaners in {location.name}</h2>
              <div className="prose prose-lg text-secondary/70 mb-12 max-w-none">
                <p className="mb-6">Rank & Rent is proud to serve the {location.name} community. We understand the high standards expected by residents and businesses in this area, and we strive to exceed them with every clean.</p>
                <p>Our local teams are familiar with the area and can provide prompt, reliable service whether you're in the heart of {location.name} or in the surrounding neighborhoods.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                <div className="bg-accent/30 p-8 rounded-3xl border border-purple-100">
                  <h3 className="text-xl font-bold text-secondary mb-6">Neighborhoods We Serve</h3>
                  <ul className="grid grid-cols-1 gap-4">
                    {location.neighborhoods.map((n, i) => (
                      <li key={i} className="flex items-center text-secondary/80 font-medium">
                        <CheckCircle2 className="h-5 w-5 text-primary mr-3" />
                        {n}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-secondary p-8 rounded-3xl text-white">
                  <h3 className="text-xl font-bold mb-6">Local Benefits</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start">
                      <Star className="h-5 w-5 text-primary-light mr-3 shrink-0" />
                      <span className="text-white/70 text-sm">Local cleaners who know {location.name}</span>
                    </li>
                    <li className="flex items-start">
                      <Star className="h-5 w-5 text-primary-light mr-3 shrink-0" />
                      <span className="text-white/70 text-sm">Fast response times for urgent bookings</span>
                    </li>
                    <li className="flex items-start">
                      <Star className="h-5 w-5 text-primary-light mr-3 shrink-0" />
                      <span className="text-white/70 text-sm">No travel surcharges for local residents</span>
                    </li>
                  </ul>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-secondary mb-8">Services Available in {location.name}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {SERVICES.map((service) => (
                  <div 
                    key={service.id}
                    className="p-6 border border-purple-100 rounded-2xl hover:border-primary transition-all group cursor-pointer"
                    onClick={() => onPageChange(`service-${service.slug}`)}
                  >
                    <h4 className="text-lg font-bold text-secondary mb-2 group-hover:text-primary transition-colors">{service.title}</h4>
                    <p className="text-secondary/60 text-sm mb-4">{service.description}</p>
                    <span className="text-primary text-xs font-bold uppercase tracking-widest">View Details</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-28 space-y-8">
                <LeadForm title={`Quote for ${location.name}`} subtitle="Local specialists standing by" />
                
                <div className="bg-accent p-8 rounded-2xl border border-purple-100">
                  <h4 className="text-xl font-bold text-secondary mb-4">Contact Local Office</h4>
                  <div className="space-y-4">
                    <a href={`tel:${CONTACT_INFO.phone}`} className="flex items-center text-secondary hover:text-primary transition-colors">
                      <Phone className="h-5 w-5 mr-3 text-primary" />
                      <span className="font-bold">{CONTACT_INFO.phone}</span>
                    </a>
                    <div className="flex items-start text-secondary/60 text-sm">
                      <MapPin className="h-5 w-5 mr-3 text-primary shrink-0" />
                      <span>Serving all of {location.name} and surrounding London boroughs.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
