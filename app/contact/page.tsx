"use client";

import { useState } from "react";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = (): boolean => {
    const tempErrors: FormErrors = {};
    if (!form.name.trim()) {
      tempErrors.name = "Full Name is required.";
    } else if (form.name.trim().length < 3) {
      tempErrors.name = "Name must be at least 3 characters.";
    }

    if (!form.email.trim()) {
      tempErrors.email = "Email address is required.";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(form.email)
    ) {
      tempErrors.email = "Please enter a valid email address.";
    }

    if (!form.subject.trim()) {
      tempErrors.subject = "Subject is required.";
    }

    if (!form.message.trim()) {
      tempErrors.message = "Message cannot be empty.";
    } else if (form.message.trim().length < 10) {
      tempErrors.message = "Message must be at least 10 characters.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error for that field when user types
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    // Simulate server request delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSuccess(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">
            Get In Touch
          </span>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 tracking-tight mt-2">
            Contact Our Campus
          </h1>
          <p className="text-sm md:text-base text-slate-600 mt-3 max-w-xl mx-auto">
            Have questions about admissions, fees, courses, or attendance? Send us a message or reach out directly to our helpdesk.
          </p>
          <div className="w-12 h-1 bg-amber-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: Contact Info & Map Details (5 columns on large screens) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Contact Details Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-6">
              <h3 className="font-serif font-bold text-lg text-slate-900 border-b border-slate-100 pb-3">
                Admissions & General Office
              </h3>

              <div className="space-y-4">
                {/* Management Trust */}
                <div className="flex gap-4">
                  <div className="bg-slate-100 text-blue-900 p-2.5 h-10 w-10 rounded-lg shrink-0 flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Management & Trust</h4>
                    <p className="text-sm text-slate-700 mt-1 font-semibold leading-snug">
                      Maalik Memorial Socio Economic Development Trust
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Secretary: Mr. Shiv Ranjan (Mobile: 9431224398)
                    </p>
                  </div>
                </div>

                {/* College Campus Address */}
                <div className="flex gap-4">
                  <div className="bg-slate-100 text-blue-900 p-2.5 h-10 w-10 rounded-lg shrink-0 flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">College Address</h4>
                    <p className="text-sm text-slate-700 mt-1 font-medium leading-relaxed">
                      At & P.O.- Bazaura, P.S. - Dobhi, Gaya - 824201, Bihar
                    </p>
                  </div>
                </div>

                {/* City Office Address */}
                <div className="flex gap-4">
                  <div className="bg-slate-100 text-blue-900 p-2.5 h-10 w-10 rounded-lg shrink-0 flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">City Office</h4>
                    <p className="text-sm text-slate-700 mt-1 font-medium leading-relaxed">
                      73, Swarajpuri Road, Gaya - 823001, Bihar
                    </p>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex gap-4">
                  <div className="bg-slate-100 text-blue-900 p-2.5 h-10 w-10 rounded-lg shrink-0 flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">B. Ed. Admission Helpline</h4>
                    <p className="text-sm text-slate-700 mt-1 font-medium">
                      09431224398, 09934060019
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <div className="bg-slate-100 text-blue-900 p-2.5 h-10 w-10 rounded-lg shrink-0 flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email Inquiry</h4>
                    <a href="mailto:contact@smmi.org.in" className="text-sm text-blue-950 font-semibold hover:underline mt-1 block">
                      contact@smmi.org.in
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Stylized Campus Map Placeholder Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-4">
              <h3 className="font-serif font-bold text-base text-slate-900">
                Campus Location
              </h3>
              
              {/* Graphic Representation of Map */}
              <div className="h-44 bg-slate-100 rounded-xl relative overflow-hidden border border-slate-200 flex flex-col justify-center items-center text-center p-4">
                {/* SVG decorative lines representing roads/map grid */}
                <div className="absolute inset-0 opacity-10">
                  <svg width="100%" height="100%">
                    <line x1="0" y1="50" x2="100%" y2="50" stroke="currentColor" strokeWidth="6" />
                    <line x1="100" y1="0" x2="100" y2="100%" stroke="currentColor" strokeWidth="8" />
                    <line x1="0" y1="120" x2="100%" y2="20" stroke="currentColor" strokeWidth="4" />
                    <circle cx="100" cy="50" r="30" fill="currentColor" />
                  </svg>
                </div>
                
                {/* Pin Icon */}
                <div className="relative bg-red-500 text-white p-2.5 rounded-full shadow-lg z-10 animate-bounce">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                
                <h4 className="font-bold text-slate-800 text-xs mt-3 relative z-10">SMMI Campus</h4>
                <p className="text-3xs text-slate-500 mt-1 max-w-xs relative z-10">
                  Located at Bazaura, Dobhi, Gaya, Bihar. Visitor parking is available inside the main gate.
                </p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-2xs font-bold text-blue-900 mt-3 relative z-10 hover:underline flex items-center gap-1"
                >
                  Open in Google Maps
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>

          </div>

          {/* Right Side: Inquiry Form (7 columns on large screens) */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-xs min-h-[480px] flex flex-col justify-center">
              
              {isSuccess ? (
                /* Success Screen state */
                <div className="text-center space-y-6 py-8 animate-fadeIn">
                  <div className="bg-emerald-50 text-emerald-600 border border-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto shadow-xs">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-serif font-bold text-2xl text-slate-900">Message Sent Successfully!</h3>
                    <p className="text-sm text-slate-500 max-w-sm mx-auto leading-relaxed">
                      Thank you for contacting Sant Maalik Memorial Institute. Our administrative office will review your inquiry and respond to your email shortly.
                    </p>
                  </div>

                  <button
                    onClick={() => setIsSuccess(false)}
                    className="px-6 py-2.5 bg-blue-900 text-white font-bold rounded-lg text-xs hover:bg-blue-800 shadow-xs transition-all"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                /* Interactive Form state */
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="font-serif font-bold text-xl text-slate-900 mb-2">
                    Send an Inquiry
                  </h3>

                  {/* Name field */}
                  <div>
                    <label htmlFor="name" className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      placeholder="e.g. John Doe"
                      className={`block w-full px-3.5 py-2.5 border rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-2 transition-colors ${
                        errors.name
                          ? "border-red-300 focus:ring-red-100 focus:border-red-500"
                          : "border-slate-200 focus:ring-blue-900/10 focus:border-blue-900"
                      }`}
                    />
                    {errors.name && (
                      <p className="text-xs text-red-500 mt-1 font-semibold">{errors.name}</p>
                    )}
                  </div>

                  {/* Email field */}
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      placeholder="e.g. johndoe@example.com"
                      className={`block w-full px-3.5 py-2.5 border rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-2 transition-colors ${
                        errors.email
                          ? "border-red-300 focus:ring-red-100 focus:border-red-500"
                          : "border-slate-200 focus:ring-blue-900/10 focus:border-blue-900"
                      }`}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-500 mt-1 font-semibold">{errors.email}</p>
                    )}
                  </div>

                  {/* Subject field */}
                  <div>
                    <label htmlFor="subject" className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      placeholder="e.g. Inquiry regarding B.Sc. Computer Science Admissions"
                      className={`block w-full px-3.5 py-2.5 border rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-2 transition-colors ${
                        errors.subject
                          ? "border-red-300 focus:ring-red-100 focus:border-red-500"
                          : "border-slate-200 focus:ring-blue-900/10 focus:border-blue-900"
                      }`}
                    />
                    {errors.subject && (
                      <p className="text-xs text-red-500 mt-1 font-semibold">{errors.subject}</p>
                    )}
                  </div>

                  {/* Message field */}
                  <div>
                    <label htmlFor="message" className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">
                      Message Content
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      placeholder="Type your inquiry or message here..."
                      className={`block w-full px-3.5 py-2.5 border rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-2 transition-colors ${
                        errors.message
                          ? "border-red-300 focus:ring-red-100 focus:border-red-500"
                          : "border-slate-200 focus:ring-blue-900/10 focus:border-blue-900"
                      }`}
                    />
                    {errors.message && (
                      <p className="text-xs text-red-500 mt-1 font-semibold">{errors.message}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-900 text-white font-bold rounded-lg text-sm hover:bg-blue-800 shadow-xs hover:shadow-md transition-all disabled:bg-blue-900/60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        {/* Loading Spinner */}
                        <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>Submitting Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
