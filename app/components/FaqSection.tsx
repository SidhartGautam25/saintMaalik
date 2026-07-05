"use client";

import { useState } from "react";
import { themeConfig } from "../config/theme";
import SectionWrapper from "./SectionWrapper";

const faqs = [
  {
    question: "What is the admission procedure for B.Ed. and D.El.Ed.?",
    answer: "Admission is conducted as per the regulations of Bihar School Examination Board (BSEB) for D.El.Ed. and Magadh University / Bihar State CET-B.Ed. guidelines for the B.Ed. program. Candidates must clear the state-level entrance exam."
  },
  {
    question: "Is Sant Maalik Memorial Institute recognized by NCTE?",
    answer: "Yes, SMMI is fully recognized by the National Council for Teacher Education (NCTE), Eastern Regional Committee, Bhubaneswar, and is approved by the Ministry of Human Resource Development, Govt. of India."
  },
  {
    question: "What are the eligibility requirements for the B.Ed. course?",
    answer: "Candidates must have completed graduation or post-graduation with at least 50% aggregate marks (45% for SC/ST/OBC/Differently Abled categories) from a recognized university."
  },
  {
    question: "Does the college offer hostel facilities?",
    answer: "We support outstation students by offering boarding guidance and local hostel networks nearby, along with fully functional transport support to and from the Gaya city center."
  },
  {
    question: "What is the fee structure for courses at SMMI?",
    answer: "The fee structure is fully compliant with state regulatory board guidelines. For a detailed breakdown of academic fees, security deposits, and uniform charges, please visit the downloads center or contact our admissions office."
  }
];

export default function FaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const theme = themeConfig.faqSection;

  return (
    <SectionWrapper theme={theme}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header Block */}
        <div className="text-center mb-12">
          {/* Got Questions Badge */}
          <div className="flex justify-center mb-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#dbebff] border border-blue-100/50 text-[#0066ff] text-2xs font-extrabold uppercase tracking-widest shadow-xs">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Got Questions?</span>
            </div>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-blue-950">
            Frequently Asked Questions
          </h2>
          <div className="w-10 h-1 bg-[#0066ff] mx-auto mt-3.5 rounded-full"></div>
          <p className="text-xs mt-4 max-w-lg mx-auto leading-relaxed text-slate-655">
            Find answers to commonly asked questions about our teacher training programs, admission eligibility, and infrastructure.
          </p>
        </div>

        {/* Accordions Container */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className={`group rounded-xl overflow-hidden transition-all duration-300 border ${
                  isOpen
                    ? "border-blue-200 bg-white shadow-md shadow-blue-100/30"
                    : "border-slate-200/60 bg-white/90 hover:border-blue-200 shadow-xs hover:shadow-xs"
                }`}
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  type="button"
                  className={`w-full flex items-center justify-between p-5 text-left font-serif font-bold text-sm md:text-base transition-colors ${
                    isOpen ? "text-[#0066ff] bg-blue-50/20" : "text-blue-950 hover:text-[#0066ff]"
                  }`}
                >
                  <span className="pr-4">{faq.question}</span>
                  
                  {/* Rotating Chevron bubble indicator */}
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                    isOpen 
                      ? "bg-[#0066ff] text-white rotate-180" 
                      : "bg-slate-100 text-slate-400 group-hover:bg-blue-50 group-hover:text-[#0066ff]"
                  }`}>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>
                
                {/* Answer Slide-down container */}
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? "max-h-[500px] border-t border-blue-50/50" : "max-h-0"
                  }`}
                >
                  <p className="p-5 text-xs md:text-sm leading-relaxed font-sans text-slate-655 bg-slate-50/20">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </SectionWrapper>
  );
}
