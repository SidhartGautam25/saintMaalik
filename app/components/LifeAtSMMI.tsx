import Image from "next/image";
import Link from "next/link";

export default function LifeAtSMMI() {
  return (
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
  );
}
