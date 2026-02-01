"use client";

import { useState } from "react";
import Link from "next/link";

const hearAboutOptions = [
  "Online Search",
  "Social Media",
  "TripAdvisor Reviews",
  "Referral",
  "Travel Agent",
  "Repeat Guest",
  "Reputation",
  "SafariBookings",
  "Lonely Planet",
  "Website",
  "YouTube",
];

export default function EnquirePage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    nationality: "",
    email: "",
    phone: "",
    adults: "",
    teens: "",
    children: "",
    infants: "",
    dateFrom: "",
    dateTo: "",
    requests: "",
    hearAbout: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, send to API or email endpoint
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-stone-800 mb-4">Thank you for your enquiry</h1>
        <p className="text-stone-600 mb-6">We&apos;ll get back to you shortly with a tailored quote for your safari or mission trip.</p>
        <Link href="/" className="text-primary font-semibold hover:underline">Back to home</Link>
      </div>
    );
  }

  return (
    <div>
      <section className="bg-amber-900 py-12 text-center text-white">
        <h1 className="text-4xl font-bold">Book Your Safari or Mission Trip</h1>
        <p className="text-white/90 mt-2">Quick Trip Request · Children below 3 years enjoy free Safari</p>
      </section>

      <section className="py-16 max-w-2xl mx-auto px-4 sm:px-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-stone-700 mb-1">Name *</label>
            <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange} className="w-full rounded-lg border border-stone-300 px-4 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500" />
          </div>
          <div>
            <label htmlFor="nationality" className="block text-sm font-medium text-stone-700 mb-1">Nationality</label>
            <input type="text" id="nationality" name="nationality" value={formData.nationality} onChange={handleChange} className="w-full rounded-lg border border-stone-300 px-4 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500" />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-1">Email *</label>
            <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} className="w-full rounded-lg border border-stone-300 px-4 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500" />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-stone-700 mb-1">Phone / WhatsApp Number *</label>
            <input type="tel" id="phone" name="phone" required value={formData.phone} onChange={handleChange} className="w-full rounded-lg border border-stone-300 px-4 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500" />
          </div>
          <div>
            <p className="text-sm font-medium text-stone-700 mb-2">How many Travellers?</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <label htmlFor="adults" className="block text-xs text-stone-500 mb-1">Adults</label>
                <input type="number" id="adults" name="adults" min="0" value={formData.adults} onChange={handleChange} className="w-full rounded-lg border border-stone-300 px-3 py-2" />
              </div>
              <div>
                <label htmlFor="teens" className="block text-xs text-stone-500 mb-1">Teens (12–17yrs)</label>
                <input type="number" id="teens" name="teens" min="0" value={formData.teens} onChange={handleChange} className="w-full rounded-lg border border-stone-300 px-3 py-2" />
              </div>
              <div>
                <label htmlFor="children" className="block text-xs text-stone-500 mb-1">Children (3–11yrs)</label>
                <input type="number" id="children" name="children" min="0" value={formData.children} onChange={handleChange} className="w-full rounded-lg border border-stone-300 px-3 py-2" />
              </div>
              <div>
                <label htmlFor="infants" className="block text-xs text-stone-500 mb-1">Infants (below 3yrs)</label>
                <input type="number" id="infants" name="infants" min="0" value={formData.infants} onChange={handleChange} className="w-full rounded-lg border border-stone-300 px-3 py-2" />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="dateFrom" className="block text-sm font-medium text-stone-700 mb-1">Preferred Safari Date (From)</label>
              <input type="date" id="dateFrom" name="dateFrom" value={formData.dateFrom} onChange={handleChange} className="w-full rounded-lg border border-stone-300 px-4 py-2" />
            </div>
            <div>
              <label htmlFor="dateTo" className="block text-sm font-medium text-stone-700 mb-1">Safari Finish Date</label>
              <input type="date" id="dateTo" name="dateTo" value={formData.dateTo} onChange={handleChange} className="w-full rounded-lg border border-stone-300 px-4 py-2" />
            </div>
          </div>
          <div>
            <label htmlFor="requests" className="block text-sm font-medium text-stone-700 mb-1">Tell us about your safari requests</label>
            <textarea id="requests" name="requests" rows={4} value={formData.requests} onChange={handleChange} className="w-full rounded-lg border border-stone-300 px-4 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500" placeholder="Destinations, interests, mission focus, etc." />
          </div>
          <div>
            <label htmlFor="hearAbout" className="block text-sm font-medium text-stone-700 mb-1">How did you hear about us?</label>
            <select id="hearAbout" name="hearAbout" value={formData.hearAbout} onChange={handleChange} className="w-full rounded-lg border border-stone-300 px-4 py-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500">
              <option value="">Select...</option>
              {hearAboutOptions.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
          <button type="submit" className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-4 rounded-lg transition-colors">
            Send Enquiry
          </button>
        </form>
      </section>
    </div>
  );
}
