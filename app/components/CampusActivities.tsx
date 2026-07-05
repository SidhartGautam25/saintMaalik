import { themeConfig } from "../config/theme";
import SectionWrapper from "./SectionWrapper";

export default function CampusActivities() {
  const theme = themeConfig.campusActivities;
  const isGradient = theme === "gradient";

  return (
    <SectionWrapper theme={theme}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className={`text-xs font-bold uppercase tracking-widest mb-3 ${isGradient ? "text-amber-400" : "text-amber-600"}`}>
            Campus Life
          </h2>
          <p className={`text-3xl font-serif font-bold tracking-tight ${isGradient ? "text-white" : "text-slate-900"}`}>
            School Activities & Training Highlights
          </p>
          <div className="w-12 h-1 bg-amber-500 mx-auto mt-4 rounded-full"></div>
          <p className={`text-sm mt-4 max-w-xl mx-auto ${isGradient ? "text-slate-300" : "text-slate-505"}`}>
            Our trainees participate in diverse academic, practical, and co-curricular programs designed to build comprehensive educational leadership.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Activity 1 */}
          <div className={`group rounded-2xl overflow-hidden transition-all duration-300 flex flex-col h-full ${
            isGradient
              ? "bg-slate-900/40 backdrop-blur-md border border-white/10 text-white"
              : "bg-slate-50 border border-slate-100 hover:bg-white hover:border-slate-200/60 shadow-xs hover:shadow-md"
          }`}>
            <div className={`relative aspect-video w-full flex flex-col items-center justify-center border-b ${
              isGradient ? "bg-slate-950/40 border-white/5" : "bg-linear-to-br from-slate-50 to-slate-100 border-slate-100"
            }`}>
              <div className="absolute inset-0 bg-radial-gradient(#e2e8f0_1px,transparent_1px) background-size-[16px_16px] opacity-60"></div>
              <div className="relative z-10 flex flex-col items-center gap-2 p-4 text-center">
                <div className={`p-3 rounded-full shadow-xs group-hover:scale-110 transition-all duration-300 ${
                  isGradient ? "bg-slate-900 text-amber-400" : "bg-white text-slate-400 group-hover:text-amber-500"
                }`}>
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-3xs font-semibold text-slate-400 uppercase tracking-widest">Image Area</span>
              </div>
            </div>
            <div className="p-5 flex flex-col flex-grow">
              <div className="mb-3">
                <span className={`text-3xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                  isGradient ? "bg-blue-950/80 text-blue-300 border-blue-900/50" : "bg-blue-50 text-blue-900 border-blue-100"
                }`}>
                  Academics
                </span>
              </div>
              <h3 className={`text-lg font-bold transition-colors mb-2 ${isGradient ? "text-white group-hover:text-amber-400" : "text-slate-900 group-hover:text-blue-900"}`}>
                Micro-Teaching Practice
              </h3>
              <p className={`text-xs leading-relaxed mb-4 flex-grow ${isGradient ? "text-slate-300" : "text-slate-650"}`}>
                Trainees practice classroom instruction in simulated teaching sessions, focusing on essential pedagogical skills and feedback.
              </p>
              <div className={`pt-2 border-t flex items-center justify-between text-2xs font-semibold transition-colors ${
                isGradient ? "border-slate-800 text-slate-400 group-hover:text-amber-400" : "border-slate-100 text-slate-400 group-hover:text-blue-900"
              }`}>
                <span>Learn more</span>
                <svg className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Activity 2 */}
          <div className={`group rounded-2xl overflow-hidden transition-all duration-300 flex flex-col h-full ${
            isGradient
              ? "bg-slate-900/40 backdrop-blur-md border border-white/10 text-white"
              : "bg-slate-50 border border-slate-100 hover:bg-white hover:border-slate-200/60 shadow-xs hover:shadow-md"
          }`}>
            <div className={`relative aspect-video w-full flex flex-col items-center justify-center border-b ${
              isGradient ? "bg-slate-950/40 border-white/5" : "bg-linear-to-br from-slate-50 to-slate-100 border-slate-100"
            }`}>
              <div className="absolute inset-0 bg-radial-gradient(#e2e8f0_1px,transparent_1px) background-size-[16px_16px] opacity-60"></div>
              <div className="relative z-10 flex flex-col items-center gap-2 p-4 text-center">
                <div className={`p-3 rounded-full shadow-xs group-hover:scale-110 transition-all duration-300 ${
                  isGradient ? "bg-slate-900 text-amber-400" : "bg-white text-slate-400 group-hover:text-amber-500"
                }`}>
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-3xs font-semibold text-slate-400 uppercase tracking-widest">Image Area</span>
              </div>
            </div>
            <div className="p-5 flex flex-col flex-grow">
              <div className="mb-3">
                <span className={`text-3xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                  isGradient ? "bg-blue-950/80 text-blue-300 border-blue-900/50" : "bg-blue-50 text-blue-900 border-blue-100"
                }`}>
                  Training
                </span>
              </div>
              <h3 className={`text-lg font-bold transition-colors mb-2 ${isGradient ? "text-white group-hover:text-amber-400" : "text-slate-900 group-hover:text-blue-900"}`}>
                Workshops & Seminars
              </h3>
              <p className={`text-xs leading-relaxed mb-4 flex-grow ${isGradient ? "text-slate-300" : "text-slate-650"}`}>
                Regular expert-led workshops introducing trainees to modern educational tools, ICT integration, and class management techniques.
              </p>
              <div className={`pt-2 border-t flex items-center justify-between text-2xs font-semibold transition-colors ${
                isGradient ? "border-slate-800 text-slate-400 group-hover:text-amber-400" : "border-slate-100 text-slate-400 group-hover:text-blue-900"
              }`}>
                <span>Learn more</span>
                <svg className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Activity 3 */}
          <div className={`group rounded-2xl overflow-hidden transition-all duration-300 flex flex-col h-full ${
            isGradient
              ? "bg-slate-900/40 backdrop-blur-md border border-white/10 text-white"
              : "bg-slate-50 border border-slate-100 hover:bg-white hover:border-slate-200/60 shadow-xs hover:shadow-md"
          }`}>
            <div className={`relative aspect-video w-full flex flex-col items-center justify-center border-b ${
              isGradient ? "bg-slate-950/40 border-white/5" : "bg-linear-to-br from-slate-50 to-slate-100 border-slate-100"
            }`}>
              <div className="absolute inset-0 bg-radial-gradient(#e2e8f0_1px,transparent_1px) background-size-[16px_16px] opacity-60"></div>
              <div className="relative z-10 flex flex-col items-center gap-2 p-4 text-center">
                <div className={`p-3 rounded-full shadow-xs group-hover:scale-110 transition-all duration-300 ${
                  isGradient ? "bg-slate-900 text-amber-400" : "bg-white text-slate-400 group-hover:text-amber-500"
                }`}>
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-3xs font-semibold text-slate-400 uppercase tracking-widest">Image Area</span>
              </div>
            </div>
            <div className="p-5 flex flex-col flex-grow">
              <div className="mb-3">
                <span className={`text-3xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                  isGradient ? "bg-blue-950/80 text-blue-300 border-blue-900/50" : "bg-blue-50 text-blue-900 border-blue-100"
                }`}>
                  Events
                </span>
              </div>
              <h3 className={`text-lg font-bold transition-colors mb-2 ${isGradient ? "text-white group-hover:text-amber-400" : "text-slate-900 group-hover:text-blue-900"}`}>
                Cultural Exhibitions
              </h3>
              <p className={`text-xs leading-relaxed mb-4 flex-grow ${isGradient ? "text-slate-300" : "text-slate-655"}`}>
                Co-curricular events, sports meets, and artistic exhibitions to build teamwork, creativity, and administrative skills.
              </p>
              <div className={`pt-2 border-t flex items-center justify-between text-2xs font-semibold transition-colors ${
                isGradient ? "border-slate-800 text-slate-400 group-hover:text-amber-400" : "border-slate-100 text-slate-400 group-hover:text-blue-900"
              }`}>
                <span>Learn more</span>
                <svg className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Activity 4 */}
          <div className={`group rounded-2xl overflow-hidden transition-all duration-300 flex flex-col h-full ${
            isGradient
              ? "bg-slate-900/40 backdrop-blur-md border border-white/10 text-white"
              : "bg-slate-50 border border-slate-100 hover:bg-white hover:border-slate-200/60 shadow-xs hover:shadow-md"
          }`}>
            <div className={`relative aspect-video w-full flex flex-col items-center justify-center border-b ${
              isGradient ? "bg-slate-950/40 border-white/5" : "bg-linear-to-br from-slate-50 to-slate-100 border-slate-100"
            }`}>
              <div className="absolute inset-0 bg-radial-gradient(#e2e8f0_1px,transparent_1px) background-size-[16px_16px] opacity-60"></div>
              <div className="relative z-10 flex flex-col items-center gap-2 p-4 text-center">
                <div className={`p-3 rounded-full shadow-xs group-hover:scale-110 transition-all duration-300 ${
                  isGradient ? "bg-slate-900 text-amber-400" : "bg-white text-slate-400 group-hover:text-amber-500"
                }`}>
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-3xs font-semibold text-slate-400 uppercase tracking-widest">Image Area</span>
              </div>
            </div>
            <div className="p-5 flex flex-col flex-grow">
              <div className="mb-3">
                <span className={`text-3xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                  isGradient ? "bg-blue-950/80 text-blue-300 border-blue-900/50" : "bg-blue-50 text-blue-900 border-blue-100"
                }`}>
                  Outreach
                </span>
              </div>
              <h3 className={`text-lg font-bold transition-colors mb-2 ${isGradient ? "text-white group-hover:text-amber-400" : "text-slate-900 group-hover:text-blue-900"}`}>
                Community Campaigns
              </h3>
              <p className={`text-xs leading-relaxed mb-4 flex-grow ${isGradient ? "text-slate-300" : "text-slate-655"}`}>
                Social service camps, cleanliness campaigns, and literacy initiatives in neighboring villages, fostering community integration.
              </p>
              <div className={`pt-2 border-t flex items-center justify-between text-2xs font-semibold transition-colors ${
                isGradient ? "border-slate-800 text-slate-400 group-hover:text-amber-400" : "border-slate-100 text-slate-400 group-hover:text-blue-900"
              }`}>
                <span>Learn more</span>
                <svg className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
