import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, ArrowLeft, Phone, Calendar } from 'lucide-react';
import { LeadForm } from '../components/LeadForm';
import { Service } from '../types';
import { CONTACT_INFO } from '../constants';

export const ServiceDetail = ({ service, onPageChange }: { service: Service, onPageChange: (page: string) => void }) => {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-secondary py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={service.image} alt="" className="w-full h-full object-cover blur-sm" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <button 
            onClick={() => onPageChange('services')}
            className="flex items-center text-primary-light font-bold mb-8 hover:underline"
          >
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to Services
          </button>
          <h1 className="text-5xl font-bold text-white mb-6">{service.title}</h1>
          <p className="text-xl text-white/70 max-w-2xl leading-relaxed">{service.description}</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <img 
                src={service.image} 
                alt={service.title} 
                className="w-full h-[400px] object-cover rounded-3xl mb-12 shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <h2 className="text-3xl font-bold text-secondary mb-6">Expert {service.title} in London</h2>
              <div className="prose prose-lg text-secondary/70 mb-12 max-w-none">
                <p className="mb-6">{service.longDescription}</p>
                <p>Our team uses eco-friendly products and state-of-the-art equipment to ensure the best results for your space. Whether you need a one-time deep clean or regular maintenance, we tailor our approach to meet your specific needs and exceed your expectations.</p>
              </div>

              <div className="bg-accent/30 p-10 rounded-3xl border border-purple-100">
                <h3 className="text-2xl font-bold text-secondary mb-8">What's Included?</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {service.features.map((feature, index) => (
                    <div key={index} className="flex items-center p-4 bg-white rounded-xl shadow-sm border border-purple-50">
                      <CheckCircle2 className="h-6 w-6 text-primary mr-4 shrink-0" />
                      <span className="font-semibold text-secondary">{feature}</span>
                    </div>
                  ))}
                  <div className="flex items-center p-4 bg-white rounded-xl shadow-sm border border-purple-50">
                    <CheckCircle2 className="h-6 w-6 text-primary mr-4 shrink-0" />
                    <span className="font-semibold text-secondary">Eco-friendly Products</span>
                  </div>
                  <div className="flex items-center p-4 bg-white rounded-xl shadow-sm border border-purple-50">
                    <CheckCircle2 className="h-6 w-6 text-primary mr-4 shrink-0" />
                    <span className="font-semibold text-secondary">Insured Professionals</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-28 space-y-8">
                <LeadForm title="Book This Service" subtitle="Get a custom quote today" />
                
                <div className="bg-secondary p-8 rounded-2xl text-white">
                  <h4 className="text-xl font-bold mb-4">Need Help?</h4>
                  <p className="text-white/60 text-sm mb-6">Speak with one of our cleaning specialists to discuss your requirements.</p>
                  <a 
                    href={`tel:${CONTACT_INFO.phone}`}
                    className="flex items-center justify-center w-full bg-primary py-4 rounded-xl font-bold hover:bg-primary-light transition-all"
                  >
                    <Phone className="h-5 w-5 mr-2" /> {CONTACT_INFO.phone}
                  </a>
                </div>

                <div className="border border-purple-100 p-8 rounded-2xl">
                  <div className="flex items-center mb-4">
                    <Calendar className="h-6 w-6 text-primary mr-3" />
                    <h4 className="text-lg font-bold text-secondary">Availability</h4>
                  </div>
                  <p className="text-secondary/60 text-sm">We operate 7 days a week, including bank holidays. Same-day bookings available in most areas.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
