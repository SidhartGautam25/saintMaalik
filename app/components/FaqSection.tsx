"use client";

import { useState } from "react";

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

  return (
    <section className="bg-white py-16 md:py-24 border-t border-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-3">
            FAQ
          </h2>
          <p className="text-3xl font-serif font-bold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </p>
          <div className="w-12 h-1 bg-amber-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="bg-slate-50 border border-slate-100 rounded-xl overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  type="button"
                  className="w-full flex items-center justify-between p-5 text-left font-semibold text-slate-800 hover:text-blue-900 transition-colors"
                >
                  <span>{faq.question}</span>
                  <svg
                    className={`w-5 h-5 text-slate-500 transition-transform duration-300 shrink-0 ml-4 ${
                      isOpen ? "transform rotate-180 text-amber-500" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? "max-h-[500px] border-t border-slate-100" : "max-h-0"
                  }`}
                >
                  <p className="p-5 text-xs md:text-sm text-slate-600 leading-relaxed font-sans bg-white">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
