import React from 'react';
import { motion } from 'motion/react';
import { Star, ShieldCheck, Clock, ThumbsUp, ArrowRight, CheckCircle2 } from 'lucide-react';
import { LeadForm } from '../components/LeadForm';
import { SERVICES, LOCATIONS } from '../constants';

export const Home = ({ onPageChange }: { onPageChange: (page: string) => void }) => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-white">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=2000" 
            alt="Clean Home" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center space-x-2 bg-accent px-4 py-2 rounded-full mb-6">
                <Star className="h-4 w-4 text-primary fill-primary" />
                <span className="text-primary font-bold text-xs uppercase tracking-widest">Top Rated in London</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-secondary leading-[1.1] mb-6">
                Professional <span className="text-primary">Cleaning</span> Services You Can Trust
              </h1>
              <p className="text-xl text-secondary/70 mb-8 max-w-lg leading-relaxed">
                Experience the joy of a spotless home or office. Our expert team provides reliable, high-quality cleaning across London.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-10">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                  <span className="text-sm font-semibold text-secondary">Fully Insured</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-primary" />
                  <span className="text-sm font-semibold text-secondary">Vetted Cleaners</span>
                </div>
                <div className="flex items-center space-x-2">
                  <ThumbsUp className="h-5 w-5 text-primary" />
                  <span className="text-sm font-semibold text-secondary">100% Satisfaction</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => onPageChange('contact')}
                  className="bg-primary hover:bg-primary-light text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-primary/20 transition-all flex items-center justify-center group"
                >
                  Book Your Clean
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button 
                  onClick={() => onPageChange('services')}
                  className="bg-secondary hover:bg-secondary/90 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all"
                >
                  View Services
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <LeadForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-accent/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-secondary mb-4">Our Premium Services</h2>
            <p className="text-secondary/60 max-w-2xl mx-auto">We offer a comprehensive range of cleaning solutions tailored to your specific requirements.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group border border-purple-50"
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold text-secondary mb-3">{service.title}</h3>
                  <p className="text-secondary/60 text-sm mb-6 leading-relaxed">{service.description}</p>
                  <ul className="space-y-2 mb-8">
                    {service.features.slice(0, 3).map((f, i) => (
                      <li key={i} className="flex items-center text-xs font-medium text-secondary/80">
                        <CheckCircle2 className="h-4 w-4 text-primary mr-2" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button 
                    onClick={() => onPageChange(`service-${service.slug}`)}
                    className="w-full py-3 rounded-lg border border-primary text-primary font-bold hover:bg-primary hover:text-white transition-all"
                  >
                    Learn More
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="mb-6 md:mb-0">
              <h2 className="text-4xl font-bold text-secondary mb-4">Areas We Cover</h2>
              <p className="text-secondary/60 max-w-xl">Providing top-tier cleaning services across London's most prominent boroughs.</p>
            </div>
            <button 
              onClick={() => onPageChange('locations')}
              className="text-primary font-bold flex items-center hover:underline"
            >
              View all locations <ArrowRight className="ml-2 h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {LOCATIONS.map((location) => (
              <div 
                key={location.id}
                className="relative h-80 rounded-2xl overflow-hidden group cursor-pointer shadow-xl"
                onClick={() => onPageChange(`location-${location.slug}`)}
              >
                <img 
                  src={location.image} 
                  alt={location.name} 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8">
                  <h3 className="text-2xl font-bold text-white mb-2">{location.name}</h3>
                  <p className="text-white/70 text-sm mb-4">{location.description}</p>
                  <span className="inline-flex items-center text-white font-bold text-xs uppercase tracking-widest bg-primary px-3 py-1 rounded">
                    Explore Area
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-secondary text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/10 skew-x-12 translate-x-1/4" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-8">Why Choose Rank & Rent?</h2>
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="bg-primary p-3 rounded-xl mr-5">
                    <ShieldCheck className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Fully Insured & Vetted</h4>
                    <p className="text-white/60 leading-relaxed">Every cleaner undergoes a rigorous background check and is fully insured for your peace of mind.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-primary p-3 rounded-xl mr-5">
                    <ThumbsUp className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Quality Guaranteed</h4>
                    <p className="text-white/60 leading-relaxed">Not happy with the clean? We'll come back and re-clean for free. Your satisfaction is our priority.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-primary p-3 rounded-xl mr-5">
                    <Clock className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Flexible Scheduling</h4>
                    <p className="text-white/60 leading-relaxed">Book a one-off clean or set up a recurring schedule that fits your lifestyle perfectly.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white/5 backdrop-blur-lg p-10 rounded-3xl border border-white/10">
                <div className="flex items-center mb-6">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400 mr-1" />)}
                  <span className="ml-3 font-bold">4.9/5 Average Rating</span>
                </div>
                <p className="text-xl italic mb-8 leading-relaxed">
                  "The best cleaning service I've used in London. Professional, thorough, and very reliable. My house has never looked better!"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center font-bold text-lg">S</div>
                  <div className="ml-4">
                    <p className="font-bold">Sarah Jenkins</p>
                    <p className="text-white/40 text-sm">Westminster Resident</p>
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
