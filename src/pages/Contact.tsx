import React from 'react';
import { Mail, Phone, MapPin, Clock, MessageSquare } from 'lucide-react';
import { LeadForm } from '../components/LeadForm';
import { CONTACT_INFO } from '../constants';

export const Contact = () => {
  return (
    <div className="pt-20">
      <section className="bg-secondary py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6">Get in Touch</h1>
              <p className="text-xl text-white/60 mb-12 leading-relaxed">Have questions or ready to book? We're here to help. Contact us using the form or through our direct channels.</p>
              
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="bg-primary p-3 rounded-xl mr-5">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-1">Call Us</h4>
                    <p className="text-white/60">{CONTACT_INFO.phone}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-primary p-3 rounded-xl mr-5">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-1">Email Us</h4>
                    <p className="text-white/60">{CONTACT_INFO.email}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-primary p-3 rounded-xl mr-5">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-1">Visit Us</h4>
                    <p className="text-white/60">{CONTACT_INFO.address}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/20 blur-2xl rounded-3xl" />
              <LeadForm title="Send a Message" subtitle="We'll get back to you shortly" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="bg-accent/50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-4">Opening Hours</h3>
              <p className="text-secondary/60 text-sm">Mon - Fri: 8am - 8pm</p>
              <p className="text-secondary/60 text-sm">Sat - Sun: 9am - 6pm</p>
            </div>
            <div className="text-center">
              <div className="bg-accent/50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <MessageSquare className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-4">Live Chat</h3>
              <p className="text-secondary/60 text-sm">Available during business hours</p>
              <p className="text-primary text-sm font-bold mt-2 cursor-pointer hover:underline">Start Chat Now</p>
            </div>
            <div className="text-center">
              <div className="bg-accent/50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-4">Service Area</h3>
              <p className="text-secondary/60 text-sm">Serving all London boroughs</p>
              <p className="text-secondary/60 text-sm">Greater London & surrounding areas</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
