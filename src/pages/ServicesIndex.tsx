import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../constants';

export const ServicesIndex = ({ onPageChange }: { onPageChange: (page: string) => void }) => {
  return (
    <div className="pt-20">
      <section className="bg-secondary py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Our Cleaning Services</h1>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">Professional cleaning solutions for every need. Explore our range of specialized services below.</p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {SERVICES.map((service, index) => (
              <div 
                key={service.id}
                className={`flex flex-col lg:flex-row items-center gap-16 ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className="lg:w-1/2">
                  <div className="relative">
                    <div className="absolute -inset-4 bg-primary/10 rounded-3xl -rotate-2" />
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="relative rounded-3xl shadow-2xl w-full h-[400px] object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <div className="lg:w-1/2">
                  <h2 className="text-4xl font-bold text-secondary mb-6">{service.title}</h2>
                  <p className="text-lg text-secondary/70 mb-8 leading-relaxed">{service.longDescription}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                    {service.features.map((f, i) => (
                      <div key={i} className="flex items-center text-secondary/80 font-medium">
                        <CheckCircle2 className="h-5 w-5 text-primary mr-3" />
                        {f}
                      </div>
                    ))}
                  </div>
                  <button 
                    onClick={() => onPageChange(`service-${service.slug}`)}
                    className="bg-primary hover:bg-primary-light text-white px-8 py-4 rounded-xl font-bold transition-all flex items-center group"
                  >
                    View Service Details
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
