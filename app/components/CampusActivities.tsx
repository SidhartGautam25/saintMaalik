export default function CampusActivities() {
  return (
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
              <div className="absolute inset-0 bg-radial-gradient(#e2e8f0_1px,transparent_1px) background-size-[16px_16px] opacity-60"></div>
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
              <div className="absolute inset-0 bg-radial-gradient(#e2e8f0_1px,transparent_1px) background-size-[16px_16px] opacity-60"></div>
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
              <div className="absolute inset-0 bg-radial-gradient(#e2e8f0_1px,transparent_1px) background-size-[16px_16px] opacity-60"></div>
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
              <div className="absolute inset-0 bg-radial-gradient(#e2e8f0_1px,transparent_1px) background-size-[16px_16px] opacity-60"></div>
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
  );
}
