import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white overflow-hidden py-10 sm:py-16 lg:py-20 min-h-[85vh] lg:min-h-[90vh] flex items-center">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-15 pointer-events-none"></div>

      {/* Background glow effects */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/4"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none translate-y-1/3 -translate-x-1/4"></div>

      {/* Background Image (Desktop only - hides on mobile to keep text 100% legible) */}
      <div className="absolute inset-0 z-0 hidden lg:block">
        <Image
          src="/images/college/img_1.jpeg"
          alt="Sant Maalik Memorial Institute Campus Building"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Gradients to fade leftwards and guarantee text legibility */}
        <div className="absolute inset-y-0 left-0 w-3/5 bg-gradient-to-r from-slate-950 via-slate-950/95 to-transparent z-10"></div>
      </div>

      <div className="relative z-10 max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-16 items-center">
          
          {/* Left Column: Text Content */}
          <div className="lg:col-span-8 xl:col-span-7 flex flex-col items-start space-y-5 sm:space-y-6 text-left z-20 relative">
            <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 text-amber-400 text-3xs sm:text-xs font-semibold px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full uppercase tracking-wider">
              <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>Admissions Open 2026 - 2027</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-sans font-extrabold tracking-tight leading-tight">
              <span className="block text-white">Shaping Educators.</span>
              <span className="block text-amber-400 mt-1">Building Futures.</span>
            </h1>

            {/* Gold Accent Divider */}
            <div className="flex items-center gap-1.5">
              <div className="w-10 h-1 bg-amber-500 rounded-full"></div>
              <div className="w-2 h-1 bg-amber-500 rounded-full"></div>
            </div>
            
            <h2 className="text-base sm:text-lg md:text-xl font-bold text-white tracking-wide mt-1">
              Sant Maalik Memorial Institute (SMMI), Gaya
            </h2>
            
            <p className="text-xs sm:text-sm md:text-base text-slate-300 max-w-xl leading-relaxed">
              Recognised by NCTE and Ministry of Human Resource Development, Govt. of India & Govt. of Bihar. Dedicated to preparing a solid base for future teachers.
            </p>
            
            {/* Campus Image (Mobile only - placed cleanly below text, above buttons) */}
            <div className="block lg:hidden w-full my-3">
              <div className="relative h-[200px] sm:h-[280px] w-full rounded-xl overflow-hidden border-2 border-white/10 shadow-lg bg-slate-900">
                <Image
                  src="/images/college/img_1.jpeg"
                  alt="SMMI Campus"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 to-transparent"></div>
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap gap-3 sm:gap-4 pt-1 w-full max-w-xl">
              <Link
                href="/downloads"
                className="w-full sm:w-auto px-5 py-3 sm:px-6 sm:py-3.5 bg-amber-500 text-slate-950 font-bold rounded-lg shadow-lg shadow-amber-500/10 hover:bg-amber-400 hover:shadow-amber-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 text-xs sm:text-sm flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                <span>Download Application Form</span>
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto px-5 py-3 sm:px-6 sm:py-3.5 border border-white/25 text-white font-medium rounded-lg hover:bg-white/5 hover:border-white/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 text-xs sm:text-sm flex items-center justify-center gap-2 bg-slate-950/20 backdrop-blur-xs"
              >
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <span>Contact Admissions</span>
              </Link>
            </div>

            {/* 4-Column Stats Box */}
            <div className="bg-slate-900/40 backdrop-blur-md border border-white/10 p-4 sm:p-6 rounded-2xl grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 w-full max-w-2xl mt-4 sm:mt-6 z-20">
              <div className="flex flex-col items-center text-center px-1 border-r border-white/5 last:border-0 md:border-r">
                <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400 mb-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                  </svg>
                </div>
                <span className="text-base sm:text-lg font-bold text-white tracking-tight">25+</span>
                <span className="text-[8px] sm:text-[9px] text-slate-400 uppercase tracking-widest mt-0.5 leading-tight">Years of Excellence</span>
              </div>
              
              <div className="flex flex-col items-center text-center px-1 border-r border-white/5 last:border-0 md:border-r">
                <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400 mb-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <span className="text-base sm:text-lg font-bold text-white tracking-tight">1000+</span>
                <span className="text-[8px] sm:text-[9px] text-slate-400 uppercase tracking-widest mt-0.5 leading-tight">Students Trained</span>
              </div>

              <div className="flex flex-col items-center text-center px-1 border-r border-white/5 last:border-0 md:border-r">
                <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400 mb-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138z" />
                  </svg>
                </div>
                <span className="text-base sm:text-lg font-bold text-white tracking-tight">NCTE</span>
                <span className="text-[8px] sm:text-[9px] text-slate-400 uppercase tracking-widest mt-0.5 leading-tight">Approved Institute</span>
              </div>

              <div className="flex flex-col items-center text-center px-1 last:border-0">
                <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400 mb-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span className="text-base sm:text-lg font-bold text-white tracking-tight">Gaya</span>
                <span className="text-[8px] sm:text-[9px] text-slate-400 uppercase tracking-widest mt-0.5 leading-tight">Bihar, India</span>
              </div>
            </div>
          </div>

          {/* Empty Spacer (Desktop only) */}
          <div className="lg:col-span-4 xl:col-span-5 hidden lg:block"></div>

        </div>
      </div>
    </section>
  );
}
