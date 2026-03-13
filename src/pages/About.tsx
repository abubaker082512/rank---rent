import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Users, Heart, Award, CheckCircle2 } from 'lucide-react';

export const About = () => {
  return (
    <div className="pt-20">
      <section className="bg-secondary py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">About Rank & Rent</h1>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">We're more than just a cleaning company. We're your partners in creating a healthier, happier living and working environment.</p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-secondary mb-8">Our Story & Mission</h2>
              <div className="prose prose-lg text-secondary/70 mb-8">
                <p className="mb-6">Founded in London, Rank & Rent started with a simple goal: to provide high-quality, reliable cleaning services that people can actually trust. We saw a gap in the market for a service that combined professional standards with a personal, local touch.</p>
                <p>Today, we serve thousands of homes and businesses across the city, but our core values remain the same. We believe that a clean space is essential for well-being and productivity, and we're dedicated to making that accessible to everyone.</p>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 bg-accent/30 rounded-2xl border border-purple-100">
                  <h4 className="text-3xl font-bold text-primary mb-2">5000+</h4>
                  <p className="text-secondary/60 text-sm font-bold uppercase tracking-wider">Happy Clients</p>
                </div>
                <div className="p-6 bg-accent/30 rounded-2xl border border-purple-100">
                  <h4 className="text-3xl font-bold text-primary mb-2">50+</h4>
                  <p className="text-secondary/60 text-sm font-bold uppercase tracking-wider">Expert Cleaners</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1000" 
                alt="Our Team" 
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-10 -left-10 bg-primary p-8 rounded-3xl text-white shadow-2xl hidden md:block">
                <Award className="h-12 w-12 mb-4" />
                <p className="text-2xl font-bold">10+ Years</p>
                <p className="text-white/70">of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-accent/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-secondary mb-4">Our Core Values</h2>
            <p className="text-secondary/60">The principles that guide everything we do.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-10 rounded-3xl shadow-lg border border-purple-50 text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-4">Integrity</h3>
              <p className="text-secondary/60 text-sm leading-relaxed">We are honest, transparent, and always follow through on our promises. Trust is the foundation of our business.</p>
            </div>
            <div className="bg-white p-10 rounded-3xl shadow-lg border border-purple-50 text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-4">Care</h3>
              <p className="text-secondary/60 text-sm leading-relaxed">We care about your space, your health, and our impact on the environment. We use eco-friendly products whenever possible.</p>
            </div>
            <div className="bg-white p-10 rounded-3xl shadow-lg border border-purple-50 text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-4">Community</h3>
              <p className="text-secondary/60 text-sm leading-relaxed">We're proud to be a local business and we're committed to supporting and giving back to the communities we serve.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
