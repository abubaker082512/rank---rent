import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { SERVICES, LOCATIONS } from '../constants';

export const LeadForm = ({ title = "Get a Free Quote", subtitle = "Response within 2 hours" }) => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow-2xl border border-purple-100 text-center py-16">
        <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="h-8 w-8 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-secondary mb-2">Thank You!</h3>
        <p className="text-secondary/60">Your request has been received. One of our specialists will contact you shortly.</p>
        <button 
          onClick={() => setSubmitted(false)}
          className="mt-8 text-primary font-semibold hover:underline"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-2xl shadow-2xl border border-purple-100">
      <div className="mb-8 text-center">
        <h3 className="text-2xl font-bold text-secondary mb-2">{title}</h3>
        <p className="text-secondary/60 text-sm">{subtitle}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-secondary uppercase tracking-wider mb-1.5 ml-1">Name</label>
            <input
              required
              type="text"
              placeholder="John Doe"
              className="w-full px-4 py-3 rounded-xl border border-purple-100 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-accent/30"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-secondary uppercase tracking-wider mb-1.5 ml-1">Phone</label>
            <input
              required
              type="tel"
              placeholder="07123 456789"
              className="w-full px-4 py-3 rounded-xl border border-purple-100 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-accent/30"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-secondary uppercase tracking-wider mb-1.5 ml-1">Email</label>
          <input
            required
            type="email"
            placeholder="john@example.com"
            className="w-full px-4 py-3 rounded-xl border border-purple-100 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-accent/30"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-secondary uppercase tracking-wider mb-1.5 ml-1">Service</label>
            <select className="w-full px-4 py-3 rounded-xl border border-purple-100 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-accent/30 appearance-none">
              {SERVICES.map(s => <option key={s.id} value={s.slug}>{s.title}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-secondary uppercase tracking-wider mb-1.5 ml-1">Location</label>
            <select className="w-full px-4 py-3 rounded-xl border border-purple-100 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-accent/30 appearance-none">
              {LOCATIONS.map(l => <option key={l.id} value={l.slug}>{l.name}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-secondary uppercase tracking-wider mb-1.5 ml-1">Message (Optional)</label>
          <textarea
            rows={3}
            placeholder="Tell us about your cleaning needs..."
            className="w-full px-4 py-3 rounded-xl border border-purple-100 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-accent/30 resize-none"
          ></textarea>
        </div>

        <button
          disabled={loading}
          type="submit"
          className="w-full bg-primary hover:bg-primary-light text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all flex items-center justify-center space-x-2 disabled:opacity-70"
        >
          {loading ? (
            <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <span>Request Quote</span>
              <Send className="h-4 w-4" />
            </>
          )}
        </button>
        
        <p className="text-[10px] text-center text-secondary/40 px-4">
          By submitting this form, you agree to our privacy policy and consent to being contacted regarding your request.
        </p>
      </form>
    </div>
  );
};
