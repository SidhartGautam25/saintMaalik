"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const academicPrograms = [
  {
    title: "Bachelor of Education (B.Ed.)",
    duration: "2 Years (Regular)",
    intake: "100 Seats",
    affiliation: "NCTE Recognized & Affiliated to Magadh University",
    eligibility: "Graduation or Post-Graduation with minimum 50% marks (45% for reserved categories) in science/social science/humanities/commerce stream.",
    badge: "Primary Programme",
    color: "from-blue-900 to-indigo-900",
    icon: (
      <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    )
  },
  {
    title: "Diploma in Elementary Education (D.El.Ed.)",
    duration: "2 Years (Regular)",
    intake: "100 Seats",
    affiliation: "NCTE Recognized & approved by BSEB, Patna",
    eligibility: "10+2 / Intermediate or equivalent with minimum 50% marks (45% for reserved categories).",
    badge: "Diploma Programme",
    color: "from-slate-900 to-blue-950",
    icon: (
      <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 4a2 2 0 00-2-2v3a2 2 0 11-4 0V7a2 2 0 012-2h4a2 2 0 012 2v11a2 2 0 01-2 2z" />
      </svg>
    )
  }
];

const campusFacilities = [
  {
    name: "Modern ICT Lab",
    description: "Equipped with high-speed internet, modern computers, and teaching software for digital literacy.",
    icon: (
      <svg className="w-6 h-6 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    )
  },
  {
    name: "Well-Stocked Library",
    description: "Thousands of books, journals, encyclopedias, and digital databases for research and studies.",
    icon: (
      <svg className="w-6 h-6 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    )
  },
  {
    name: "Science & Psychology Labs",
    description: "Practical experimentation zones with modern instruments, apparatus, and testing tools.",
    icon: (
      <svg className="w-6 h-6 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    )
  },
  {
    name: "Spacious Seminar Hall",
    description: "State-of-the-art auditorium for guest lectures, cultural gatherings, and interactive seminars.",
    icon: (
      <svg className="w-6 h-6 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    )
  },
  {
    name: "Sports & Fitness Ground",
    description: "A wide playground facilitating track events, indoor-outdoor games, and teacher physical training.",
    icon: (
      <svg className="w-6 h-6 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  {
    name: "Smart Audio-Visual Classrooms",
    description: "Spacious classrooms featuring overhead projectors, premium audio aids, and whiteboards.",
    icon: (
      <svg className="w-6 h-6 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    )
  }
];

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

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const recognitionItems = [
    {
      title: "NCTE Recognized",
      description: "Recognised by National Council for Teacher Education (NCTE), Govt. of India.",
      icon: (
        <svg className="w-8 h-8 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      title: "MHRD Approved",
      description: "Approved by Ministry of Human Resource Development, Govt. of India & Govt. of Bihar.",
      icon: (
        <svg className="w-8 h-8 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
    },
    {
      title: "Managed by Trust",
      description: "Managed by the Maalik Memorial Socio Economic Development Trust.",
      icon: (
        <svg className="w-8 h-8 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
    {
      title: "Teacher Training",
      description: "Aims to prepare trained teachers to match national and international competitive standards.",
      icon: (
        <svg className="w-8 h-8 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="flex flex-col w-full min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white overflow-hidden py-12 lg:py-20 min-h-[90vh] flex items-center">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none"></div>

        {/* Background glow effects */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/4"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none translate-y-1/3 -translate-x-1/4"></div>

        {/* Background Image (Full background cover, no split border) */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/college/img_1.jpeg"
            alt="Sant Maalik Memorial Institute Campus Building"
            fill
            className="object-cover object-right lg:object-center"
            priority
          />
          {/* Gradients to fade leftwards and guarantee text legibility */}
          <div className="absolute inset-y-0 left-0 w-full lg:w-3/5 bg-gradient-to-r from-slate-950 via-slate-950/90 to-transparent z-10 hidden lg:block"></div>
          <div className="absolute inset-y-0 left-0 w-full md:w-3/4 bg-gradient-to-r from-slate-950 via-slate-950/85 to-transparent z-10 hidden md:block lg:hidden"></div>
          <div className="absolute inset-0 bg-slate-950/70 z-10 md:hidden block"></div>
        </div>

        <div className="relative z-10 max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-16 items-center">
            
            {/* Left Column: Text Content */}
            <div className="lg:col-span-8 xl:col-span-7 flex flex-col items-start space-y-6 text-left z-20 relative">
              <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                <svg className="w-3.5 h-3.5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>Admissions Open 2026 - 2027</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-sans font-extrabold tracking-tight leading-tight">
                <span className="block text-white">Shaping Educators.</span>
                <span className="block text-amber-400 mt-1">Building Futures.</span>
              </h1>

              {/* Gold Accent Divider */}
              <div className="flex items-center gap-1.5">
                <div className="w-12 h-1 bg-amber-500 rounded-full"></div>
                <div className="w-2.5 h-1 bg-amber-500 rounded-full"></div>
              </div>
              
              <h2 className="text-lg md:text-xl font-bold text-white tracking-wide mt-2">
                Sant Maalik Memorial Institute (SMMI), Gaya
              </h2>
              
              <p className="text-sm md:text-base text-slate-300 max-w-xl leading-relaxed">
                Recognised by NCTE and Ministry of Human Resource Development, Govt. of India & Govt. of Bihar. Dedicated to preparing a solid base for future teachers.
              </p>
              
              <div className="flex flex-wrap sm:flex-nowrap gap-4 pt-2 w-full max-w-xl">
                <Link
                  href="/downloads"
                  className="w-full sm:w-auto px-6 py-3.5 bg-amber-500 text-slate-950 font-bold rounded-lg shadow-lg shadow-amber-500/10 hover:bg-amber-400 hover:shadow-amber-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 text-sm flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  <span>Download Application Form</span>
                </Link>
                <Link
                  href="/contact"
                  className="w-full sm:w-auto px-6 py-3.5 border border-white/20 text-white font-medium rounded-lg hover:bg-white/5 hover:border-white/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 text-sm flex items-center justify-center gap-2 bg-slate-950/20 backdrop-blur-xs"
                >
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <span>Contact Admissions</span>
                </Link>
              </div>

              {/* 4-Column Stats Box */}
              <div className="bg-slate-900/50 backdrop-blur-md border border-white/10 p-6 rounded-2xl grid grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-2xl mt-6 z-20">
                <div className="flex flex-col items-center text-center px-1 border-r border-white/5 last:border-0 md:border-r">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400 mb-2">
                    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                    </svg>
                  </div>
                  <span className="text-lg font-bold text-white tracking-tight">25+</span>
                  <span className="text-[9px] text-slate-400 uppercase tracking-widest mt-0.5 leading-tight">Years of Excellence</span>
                </div>
                
                <div className="flex flex-col items-center text-center px-1 border-r border-white/5 last:border-0 md:border-r">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400 mb-2">
                    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <span className="text-lg font-bold text-white tracking-tight">1000+</span>
                  <span className="text-[9px] text-slate-400 uppercase tracking-widest mt-0.5 leading-tight">Students Trained</span>
                </div>

                <div className="flex flex-col items-center text-center px-1 border-r border-white/5 last:border-0 md:border-r">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400 mb-2">
                    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  </div>
                  <span className="text-lg font-bold text-white tracking-tight">NCTE</span>
                  <span className="text-[9px] text-slate-400 uppercase tracking-widest mt-0.5 leading-tight">Approved Institute</span>
                </div>

                <div className="flex flex-col items-center text-center px-1 last:border-0">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400 mb-2">
                    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <span className="text-lg font-bold text-white tracking-tight">Gaya</span>
                  <span className="text-[9px] text-slate-400 uppercase tracking-widest mt-0.5 leading-tight">Bihar, India</span>
                </div>
              </div>
            </div>

            {/* Empty Right Column for desktop layout spacer */}
            <div className="lg:col-span-4 xl:col-span-5 hidden lg:block"></div>

          </div>
        </div>
      </section>

      {/* Recognition & Affiliation Section */}
      <section className="bg-white py-16 md:py-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-3">
              Credentials & Affiliations
            </h2>
            <p className="text-3xl font-serif font-bold text-slate-900 tracking-tight">
              A Recognized Center of Excellence
            </p>
            <div className="w-12 h-1 bg-amber-500 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {recognitionItems.map((item, idx) => (
              <div
                key={idx}
                className="bg-slate-50 border border-slate-100 p-6 rounded-xl transition-all duration-300 hover:shadow-md hover:bg-white"
              >
                <div className="mb-4 bg-white w-12 h-12 rounded-lg flex items-center justify-center shadow-xs border border-slate-100">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Programs Offered */}
      <section className="bg-slate-50 py-16 md:py-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-3">
              Academic Offerings
            </h2>
            <p className="text-3xl font-serif font-bold text-slate-900 tracking-tight">
              Our Professional Programs
            </p>
            <div className="w-12 h-1 bg-amber-500 mx-auto mt-4 rounded-full"></div>
            <p className="text-sm text-slate-500 mt-4 max-w-xl mx-auto">
              Empowering student-teachers with government-approved B.Ed. and D.El.Ed. training courses to achieve teaching excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {academicPrograms.map((prog, idx) => (
              <div
                key={idx}
                className="relative bg-white border border-slate-100 rounded-2xl p-6 md:p-8 shadow-xs hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col justify-between group"
              >
                {/* Decorative theme pattern */}
                <div className="absolute right-0 top-0 w-24 h-24 bg-linear-to-br from-blue-900/5 to-amber-500/5 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform duration-500"></div>

                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-3xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-blue-50 text-blue-900 border border-blue-100">
                      {prog.badge}
                    </span>
                    <div className="flex gap-2">
                      <span className="text-3xs font-semibold px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-100">
                        {prog.duration}
                      </span>
                      <span className="text-3xs font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                        {prog.intake}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-900 rounded-xl shadow-xs shrink-0">
                      {prog.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 tracking-tight group-hover:text-blue-900 transition-colors">
                        {prog.title}
                      </h3>
                      <p className="text-2xs text-slate-400 mt-1 font-medium">{prog.affiliation}</p>
                    </div>
                  </div>

                  <div className="border-t border-slate-100 pt-4 mt-4 space-y-2">
                    <h4 className="text-2xs font-bold text-slate-400 uppercase tracking-widest">Eligibility Criteria</h4>
                    <p className="text-xs text-slate-600 leading-relaxed font-sans">
                      {prog.eligibility}
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-50 flex flex-wrap gap-3 items-center justify-between">
                  <Link
                    href="/downloads"
                    className="text-xs font-semibold text-blue-900 hover:text-amber-500 transition-colors flex items-center gap-1.5"
                  >
                    <span>Download Course Prospectus</span>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                  </Link>
                  <Link
                    href="/contact"
                    className="text-xs font-bold bg-blue-900 text-white hover:bg-amber-500 px-4 py-2 rounded-md transition-colors shadow-xs"
                  >
                    Apply Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content & Sidebar */}
      <section className="bg-slate-50 py-16 md:py-20 flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* Left/Middle Column: Welcome & About */}
            <div className="lg:col-span-2 space-y-8 bg-white p-8 md:p-10 rounded-2xl border border-slate-100 shadow-xs">
              <div className="space-y-4">
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900">
                  Welcome to Sant Maalik Memorial Institute
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  Sant Maalik Memorial Institute, Gaya is recognised by the National Council for Teacher Education (NCTE), Govt. of India. The College is also recognised by the Ministry of Human Resource Development, Govt. of India & Bihar.
                </p>
                <p className="text-base text-slate-600 leading-relaxed">
                  On the demand of fast multiplying needs of the hour, SMMI has been in efforts to cope-up with the prevailing set-up of the people&apos;s mind to prepare a solid base for trainees, enabling them to match with national and international competitive atmospheres. This institute leaves no stone unturned to achieve the goal by providing all facilities in the right direction.
                </p>
                <p className="text-sm text-slate-500 italic border-l-2 border-amber-500 pl-4 py-1 leading-relaxed">
                  Our curriculum aims at developing in the student teachers concepts, competencies, attitudes, and skills related to developmentally appropriate child-centred activities and play-based teacher training approaches.
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4 border-t border-slate-100 pt-8 mt-8">
                <div className="text-center">
                  <span className="block text-3xl font-bold text-blue-900">25+</span>
                  <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Years Legacy</span>
                </div>
                <div className="text-center border-x border-slate-100">
                  <span className="block text-3xl font-bold text-blue-900">1,500+</span>
                  <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Active Students</span>
                </div>
                <div className="text-center">
                  <span className="block text-3xl font-bold text-blue-900">15:1</span>
                  <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Student Ratio</span>
                </div>
              </div>
            </div>

            {/* Right Column: Latest Announcements & Quick Links */}
            <div className="space-y-6">

              {/* Announcements Card */}
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs">
                <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-3">
                  <span className="flex h-2.5 w-2.5 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                  </span>
                  <h3 className="font-bold text-slate-900">Latest Announcements</h3>
                </div>

                <div className="space-y-4">
                  <div className="group border-b border-slate-50 pb-3 last:border-0 last:pb-0">
                    <span className="text-2xs font-semibold text-slate-400">June 14, 2026</span>
                    <Link href="/downloads" className="block text-sm font-semibold text-slate-800 group-hover:text-blue-900 mt-0.5">
                      May 2026 Monthly Attendance Report Published
                    </Link>
                    <p className="text-xs text-slate-500 mt-1">Students can download the attendance list to verify their exam eligibility.</p>
                  </div>
                  <div className="group border-b border-slate-50 pb-3 last:border-0 last:pb-0">
                    <span className="text-2xs font-semibold text-slate-400">June 08, 2026</span>
                    <Link href="/downloads" className="block text-sm font-semibold text-slate-800 group-hover:text-blue-900 mt-0.5">
                      Admission Application Form 2026-27 is Online
                    </Link>
                    <p className="text-xs text-slate-500 mt-1">Download and submit the offline application form before July 15th, 2026.</p>
                  </div>
                  <div className="group last:border-0">
                    <span className="text-2xs font-semibold text-slate-400">May 25, 2026</span>
                    <Link href="/downloads" className="block text-sm font-semibold text-slate-800 group-hover:text-blue-900 mt-0.5">
                      Even Semester Exam Time Table Released
                    </Link>
                    <p className="text-xs text-slate-500 mt-1">Download the schedule for terminal examinations commencing July 2026.</p>
                  </div>
                </div>
              </div>

              {/* Downloads Quick Card */}
              <div className="bg-blue-900 text-white p-6 rounded-2xl relative overflow-hidden shadow-md">
                <div className="relative z-10 space-y-4">
                  <h3 className="text-lg font-serif font-bold">Academic Resources</h3>
                  <p className="text-xs text-blue-200">
                    Access syllabus, academic calendars, prospectus, and previous exam reports.
                  </p>
                  <Link
                    href="/downloads"
                    className="inline-flex items-center gap-2 text-xs font-semibold bg-amber-500 text-slate-950 px-4 py-2 rounded-md hover:bg-amber-400 transition-colors"
                  >
                    <span>Go to Downloads Center</span>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
                {/* Visual SVG watermark */}
                <div className="absolute right-[-20px] bottom-[-20px] text-blue-800/40 w-32 h-32 pointer-events-none">
                  <svg fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Life at SMMI Section */}
      <section className="bg-white py-16 md:py-24 border-b border-slate-100">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 w-full">
          {/* Top Row: Intro Text & Main Images */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center lg:items-end">
            
            {/* Left Column: Heading and Description */}
            <div className="lg:col-span-4 flex flex-col items-start space-y-6 text-left pr-4">
              <div className="flex flex-col items-start">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
                  Life at SMMI
                </span>
                <div className="w-12 h-1 bg-amber-500 rounded-full mt-2.5"></div>
              </div>
              
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-slate-900 tracking-tight leading-tight">
                <span>Where Learning </span>
                <span className="block mt-1">Meets <span className="text-amber-500">Life.</span></span>
              </h2>
              
              <p className="text-sm md:text-base text-slate-500 leading-relaxed max-w-sm">
                A vibrant campus, inspiring spaces, and a supportive community shaping educators of tomorrow.
              </p>
              
              <Link
                href="/contact"
                className="px-6 py-3 border border-amber-500/30 text-slate-750 font-semibold rounded-lg hover:bg-amber-500/5 hover:border-amber-500 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 text-sm flex items-center gap-2"
              >
                <span>Explore Campus</span>
                <svg className="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>

            {/* Right Column: Two Large Images aligning at bottom */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 items-end mt-8 lg:mt-0">
              <div className="relative h-[280px] sm:h-[340px] lg:h-[400px] rounded-[2rem] overflow-hidden shadow-md border border-slate-100/50">
                <Image
                  src="/images/college/img_2.jpeg"
                  alt="Modern Campus Architecture"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative h-[320px] sm:h-[380px] lg:h-[450px] rounded-[2rem] overflow-hidden shadow-md border border-slate-100/50">
                <Image
                  src="/images/college/img_1.jpeg"
                  alt="Sant Maalik Memorial Institute Academic Building"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

          </div>

          {/* Bottom Row: 5 Small Gallery Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 mt-8">
            <div className="relative h-[150px] lg:h-[180px] rounded-[1.5rem] overflow-hidden shadow-xs border border-slate-100/50">
              <Image
                src="/images/college/img_3.jpeg"
                alt="Library Interior View"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative h-[150px] lg:h-[180px] rounded-[1.5rem] overflow-hidden shadow-xs border border-slate-100/50">
              <Image
                src="/images/college/img_4.jpeg"
                alt="Campus Green Courtyard"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative h-[150px] lg:h-[180px] rounded-[1.5rem] overflow-hidden shadow-xs border border-slate-100/50">
              <Image
                src="/images/college/img_1.jpeg"
                alt="Campus Walkway"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative h-[150px] lg:h-[180px] rounded-[1.5rem] overflow-hidden shadow-xs border border-slate-100/50">
              <Image
                src="/images/college/img_3.jpeg"
                alt="Classroom Lecture Hall"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative h-[150px] lg:h-[180px] rounded-[1.5rem] overflow-hidden shadow-xs border border-slate-100/50">
              <Image
                src="/images/college/img_4.jpeg"
                alt="Outdoor Flowers and Flora"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Features Bar */}
          <div className="mt-12 bg-slate-50/40 border border-slate-100 rounded-2xl p-5 grid grid-cols-2 md:grid-cols-5 gap-4 divide-y md:divide-y-0 md:divide-x divide-slate-200/50">
            
            <div className="flex flex-col items-center text-center px-4 py-2">
              <div className="w-10 h-10 rounded-full bg-blue-950 flex items-center justify-center text-white shadow-xs">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                </svg>
              </div>
              <span className="text-[13px] font-bold text-slate-800 tracking-tight mt-3">Quality Education</span>
            </div>

            <div className="flex flex-col items-center text-center px-4 py-2 pt-4 md:pt-2">
              <div className="w-10 h-10 rounded-full bg-blue-950 flex items-center justify-center text-white shadow-xs">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <span className="text-[13px] font-bold text-slate-800 tracking-tight mt-3">Experienced Faculty</span>
            </div>

            <div className="flex flex-col items-center text-center px-4 py-2 pt-4 md:pt-2">
              <div className="w-10 h-10 rounded-full bg-blue-950 flex items-center justify-center text-white shadow-xs">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <span className="text-[13px] font-bold text-slate-800 tracking-tight mt-3">Modern Infrastructure</span>
            </div>

            <div className="flex flex-col items-center text-center px-4 py-2 pt-4 md:pt-2">
              <div className="w-10 h-10 rounded-full bg-blue-950 flex items-center justify-center text-white shadow-xs">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <span className="text-[13px] font-bold text-slate-800 tracking-tight mt-3">NCTE Approved</span>
            </div>

            <div className="flex flex-col items-center text-center px-4 py-2 pt-4 md:pt-2">
              <div className="w-10 h-10 rounded-full bg-blue-950 flex items-center justify-center text-white shadow-xs">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.907c.961 0 1.36 1.246.588 1.81l-3.97 2.883a1 1 0 00-.364 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.971-2.883a1 1 0 00-1.17 0l-3.97 2.883c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.364-1.118L2.05 10.1c-.773-.564-.374-1.81.588-1.81h4.908a1 1 0 00.95-.69l1.519-4.674z" />
                </svg>
              </div>
              <span className="text-[13px] font-bold text-slate-800 tracking-tight mt-3">25+ Years of Excellence</span>
            </div>

          </div>

        </div>
      </section>

      {/* Director's Message Section */}
      <section className="bg-blue-950 text-white py-16 md:py-24 relative overflow-hidden">
        {/* Subtle decorative background glow */}
        <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Avatar */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative group">
                {/* Glow ring */}
                <div className="absolute -inset-1 bg-gradient-to-tr from-amber-500 to-blue-600 rounded-full blur-md opacity-30 group-hover:opacity-50 transition duration-1000"></div>
                <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full bg-slate-300 border-4 border-white/10 shadow-2xl overflow-hidden flex items-end justify-center">
                  {/* High quality silhouette SVG */}
                  <svg className="w-4/5 h-4/5 text-slate-500 translate-y-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Right Column: Message */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div>
                <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block mb-2">
                  Welcome to SMMI
                </span>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-white tracking-tight">
                  Director&apos;s Message
                </h2>
                <div className="w-16 h-1 bg-amber-500 mx-auto lg:mx-0 mt-3 rounded-full"></div>
              </div>

              <div className="space-y-4 text-blue-100/90 text-sm md:text-base leading-relaxed">
                <p>
                  We aim to work for equipping our students with the best of skill sets, knowledge, and a winning attitude to avail all opportunities locally, as well as worldwide, and build a great future for our country and the world at large. At the same time, they need to fulfill their dreams by shaping their own destiny.
                </p>
                <p>
                  We are committed to creating pathways that connect human potential to reality, promise to performance, and ambition to achievement, in order to bridge the gap between the demand and supply of skilled manpower, in terms of quality and quantity, to ensure incessant economic growth.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border border-white/20 hover:border-amber-400 text-white hover:text-amber-400 px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/5 group"
                >
                  <span>Read More</span>
                  <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* School Activities Section */}
      <section className="bg-white py-16 md:py-20 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-3">
              Campus Life
            </h2>
            <p className="text-3xl font-serif font-bold text-slate-900 tracking-tight">
              School Activities & Training Highlights
            </p>
            <div className="w-12 h-1 bg-amber-500 mx-auto mt-4 rounded-full"></div>
            <p className="text-sm text-slate-500 mt-4 max-w-xl mx-auto">
              Our trainees participate in diverse academic, practical, and co-curricular programs designed to build comprehensive educational leadership.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Activity 1 */}
            <div className="group bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:bg-white hover:border-slate-200/60 transition-all duration-300 flex flex-col h-full">
              {/* Image Placeholder */}
              <div className="relative aspect-video w-full bg-linear-to-br from-slate-50 to-slate-100 flex flex-col items-center justify-center border-b border-slate-100 group-hover:from-blue-50/50 group-hover:to-amber-50/30 transition-all duration-300">
                <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-60"></div>
                <div className="relative z-10 flex flex-col items-center gap-2 p-4 text-center">
                  <div className="p-3 bg-white rounded-full shadow-xs text-slate-400 group-hover:text-amber-500 group-hover:scale-110 transition-all duration-300">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="text-3xs font-semibold text-slate-400 uppercase tracking-widest">Image Area</span>
                </div>
              </div>
              {/* Content */}
              <div className="p-5 flex flex-col flex-grow">
                <div className="mb-3">
                  <span className="text-3xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-900 border border-blue-100">
                    Academics
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-900 transition-colors mb-2">
                  Micro-Teaching Practice
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4 flex-grow">
                  Trainees practice classroom instruction in simulated teaching sessions, focusing on essential pedagogical skills and feedback.
                </p>
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-2xs font-semibold text-slate-400 group-hover:text-blue-900 transition-colors">
                  <span>Learn more</span>
                  <svg className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Activity 2 */}
            <div className="group bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:bg-white hover:border-slate-200/60 transition-all duration-300 flex flex-col h-full">
              {/* Image Placeholder */}
              <div className="relative aspect-video w-full bg-linear-to-br from-slate-50 to-slate-100 flex flex-col items-center justify-center border-b border-slate-100 group-hover:from-blue-50/50 group-hover:to-amber-50/30 transition-all duration-300">
                <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-60"></div>
                <div className="relative z-10 flex flex-col items-center gap-2 p-4 text-center">
                  <div className="p-3 bg-white rounded-full shadow-xs text-slate-400 group-hover:text-amber-500 group-hover:scale-110 transition-all duration-300">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="text-3xs font-semibold text-slate-400 uppercase tracking-widest">Image Area</span>
                </div>
              </div>
              {/* Content */}
              <div className="p-5 flex flex-col flex-grow">
                <div className="mb-3">
                  <span className="text-3xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-100">
                    Training
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-900 transition-colors mb-2">
                  Workshops & Seminars
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4 flex-grow">
                  Regular expert-led workshops introducing trainees to modern educational tools, ICT integration, and class management techniques.
                </p>
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-2xs font-semibold text-slate-400 group-hover:text-blue-900 transition-colors">
                  <span>Learn more</span>
                  <svg className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Activity 3 */}
            <div className="group bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:bg-white hover:border-slate-200/60 transition-all duration-300 flex flex-col h-full">
              {/* Image Placeholder */}
              <div className="relative aspect-video w-full bg-linear-to-br from-slate-50 to-slate-100 flex flex-col items-center justify-center border-b border-slate-100 group-hover:from-blue-50/50 group-hover:to-amber-50/30 transition-all duration-300">
                <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-60"></div>
                <div className="relative z-10 flex flex-col items-center gap-2 p-4 text-center">
                  <div className="p-3 bg-white rounded-full shadow-xs text-slate-400 group-hover:text-amber-500 group-hover:scale-110 transition-all duration-300">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="text-3xs font-semibold text-slate-400 uppercase tracking-widest">Image Area</span>
                </div>
              </div>
              {/* Content */}
              <div className="p-5 flex flex-col flex-grow">
                <div className="mb-3">
                  <span className="text-3xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-900 border border-emerald-100">
                    Events
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-900 transition-colors mb-2">
                  Cultural Exhibitions
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4 flex-grow">
                  Co-curricular events, sports meets, and artistic exhibitions to build teamwork, creativity, and administrative skills.
                </p>
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-2xs font-semibold text-slate-400 group-hover:text-blue-900 transition-colors">
                  <span>Learn more</span>
                  <svg className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Activity 4 */}
            <div className="group bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:bg-white hover:border-slate-200/60 transition-all duration-300 flex flex-col h-full">
              {/* Image Placeholder */}
              <div className="relative aspect-video w-full bg-linear-to-br from-slate-50 to-slate-100 flex flex-col items-center justify-center border-b border-slate-100 group-hover:from-blue-50/50 group-hover:to-amber-50/30 transition-all duration-300">
                <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-60"></div>
                <div className="relative z-10 flex flex-col items-center gap-2 p-4 text-center">
                  <div className="p-3 bg-white rounded-full shadow-xs text-slate-400 group-hover:text-amber-500 group-hover:scale-110 transition-all duration-300">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="text-3xs font-semibold text-slate-400 uppercase tracking-widest">Image Area</span>
                </div>
              </div>
              {/* Content */}
              <div className="p-5 flex flex-col flex-grow">
                <div className="mb-3">
                  <span className="text-3xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-900 border border-purple-100">
                    Outreach
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-900 transition-colors mb-2">
                  Community Campaigns
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4 flex-grow">
                  Social service camps, cleanliness campaigns, and literacy initiatives in neighboring villages, fostering community integration.
                </p>
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-2xs font-semibold text-slate-400 group-hover:text-blue-900 transition-colors">
                  <span>Learn more</span>
                  <svg className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Campus Facilities Section */}
      <section className="bg-slate-50 py-16 md:py-20 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-3">
              Infrastructure
            </h2>
            <p className="text-3xl font-serif font-bold text-slate-900 tracking-tight">
              State-of-the-Art Facilities
            </p>
            <div className="w-12 h-1 bg-amber-500 mx-auto mt-4 rounded-full"></div>
            <p className="text-sm text-slate-500 mt-4 max-w-xl mx-auto">
              Our campus provides an enriching academic ecosystem equipped with resources to foster modern teaching methodologies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {campusFacilities.map((fac, idx) => (
              <div
                key={idx}
                className="group bg-white border border-slate-100 p-6 rounded-2xl transition-all duration-300 hover:shadow-md hover:border-slate-200/60 flex flex-col items-start"
              >
                <div className="mb-4 bg-slate-50 group-hover:bg-amber-50 w-12 h-12 rounded-xl flex items-center justify-center border border-slate-100 group-hover:border-amber-100 transition-colors shadow-2xs">
                  <span className="group-hover:scale-110 transition-transform">{fac.icon}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-900 transition-colors">{fac.name}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{fac.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campus Photo Gallery */}
      <section className="bg-white py-16 md:py-20 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-3">
              Campus Gallery
            </h2>
            <p className="text-3xl font-serif font-bold text-slate-900 tracking-tight">
              Life at SMMI & Campus Showcase
            </p>
            <div className="w-12 h-1 bg-amber-500 mx-auto mt-4 rounded-full"></div>
            <p className="text-sm text-slate-500 mt-4 max-w-xl mx-auto">
              Explore snapshots of our infrastructure, laboratories, study halls, and student-teacher events.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Card 1: Main Campus Building */}
            <div className="group bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 relative aspect-[4/3]">
              <Image
                src="/images/college-campus.png"
                alt="SMMI Main Campus Building"
                fill
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-5 text-white">
                <span className="text-3xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm bg-amber-500 text-slate-950 mb-2 inline-block">
                  Campus
                </span>
                <h3 className="text-base font-bold tracking-tight">Main Campus Building</h3>
              </div>
            </div>

            {/* Card 2: Institutional Monogram */}
            <div className="group bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 relative aspect-[4/3]">
              <Image
                src="/images/monogram.jpg"
                alt="SMMI Institutional Monogram"
                fill
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-5 text-white">
                <span className="text-3xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm bg-amber-500 text-slate-950 mb-2 inline-block">
                  Administration
                </span>
                <h3 className="text-base font-bold tracking-tight">Institutional Monogram</h3>
              </div>
            </div>

            {/* Card 3: Modern Computer Center (Placeholder) */}
            <div className="group bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 relative aspect-[4/3] flex flex-col items-center justify-center">
              <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-60"></div>
              <div className="relative z-10 flex flex-col items-center gap-2 p-4 text-center">
                <div className="p-3 bg-white rounded-full shadow-2xs text-slate-400 group-hover:text-amber-500 group-hover:scale-110 transition-all duration-300">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-3xs font-semibold text-slate-400 uppercase tracking-widest">ICT Computer Lab</span>
                <span className="text-2xs font-bold text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-100 mt-1">Image Pending</span>
              </div>
            </div>

            {/* Card 4: Central Reading Library (Placeholder) */}
            <div className="group bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 relative aspect-[4/3] flex flex-col items-center justify-center">
              <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-60"></div>
              <div className="relative z-10 flex flex-col items-center gap-2 p-4 text-center">
                <div className="p-3 bg-white rounded-full shadow-2xs text-slate-400 group-hover:text-amber-500 group-hover:scale-110 transition-all duration-300">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-3xs font-semibold text-slate-400 uppercase tracking-widest">Central Library</span>
                <span className="text-2xs font-bold text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-100 mt-1">Image Pending</span>
              </div>
            </div>

            {/* Card 5: Science & Teaching Laboratory (Placeholder) */}
            <div className="group bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 relative aspect-[4/3] flex flex-col items-center justify-center">
              <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-60"></div>
              <div className="relative z-10 flex flex-col items-center gap-2 p-4 text-center">
                <div className="p-3 bg-white rounded-full shadow-2xs text-slate-400 group-hover:text-amber-500 group-hover:scale-110 transition-all duration-300">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-3xs font-semibold text-slate-400 uppercase tracking-widest">Science & Psychology Lab</span>
                <span className="text-2xs font-bold text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-100 mt-1">Image Pending</span>
              </div>
            </div>

            {/* Card 6: Seminar Auditorium (Placeholder) */}
            <div className="group bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 relative aspect-[4/3] flex flex-col items-center justify-center">
              <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-60"></div>
              <div className="relative z-10 flex flex-col items-center gap-2 p-4 text-center">
                <div className="p-3 bg-white rounded-full shadow-2xs text-slate-400 group-hover:text-amber-500 group-hover:scale-110 transition-all duration-300">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-3xs font-semibold text-slate-400 uppercase tracking-widest">Seminar Auditorium</span>
                <span className="text-2xs font-bold text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-100 mt-1">Image Pending</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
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
    </div>
  );
}
