import Image from "next/image";
import { themeConfig } from "../config/theme";
import SectionWrapper from "./SectionWrapper";

export default function CampusGallery() {
  const theme = themeConfig.campusGallery;
  const isGradient = theme === "gradient";

  return (
    <SectionWrapper theme={theme}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className={`text-xs font-bold uppercase tracking-widest mb-3 ${isGradient ? "text-amber-400" : "text-amber-600"}`}>
            Campus Gallery
          </h2>
          <p className={`text-3xl font-serif font-bold tracking-tight ${isGradient ? "text-white" : "text-slate-900"}`}>
            Life at SMMI & Campus Showcase
          </p>
          <div className="w-12 h-1 bg-amber-500 mx-auto mt-4 rounded-full"></div>
          <p className={`text-sm mt-4 max-w-xl mx-auto ${isGradient ? "text-slate-350" : "text-slate-500"}`}>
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

          {/* Card 3: Modern Computer Center */}
          <div className={`group rounded-2xl overflow-hidden shadow-xs transition-all duration-300 relative aspect-[4/3] flex flex-col items-center justify-center border ${
            isGradient
              ? "bg-slate-900/40 border-white/10 hover:bg-slate-900/60"
              : "bg-slate-50 border-slate-100 hover:shadow-md hover:bg-white"
          }`}>
            <div className="absolute inset-0 bg-radial-gradient(#e2e8f0_1px,transparent_1px) background-size-[16px_16px] opacity-60"></div>
            <div className="relative z-10 flex flex-col items-center gap-2 p-4 text-center">
              <div className={`p-3 rounded-full shadow-2xs group-hover:scale-110 transition-all duration-300 ${
                isGradient ? "bg-slate-950 text-amber-400" : "bg-white text-slate-400 group-hover:text-amber-500"
              }`}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <span className={`text-3xs font-semibold uppercase tracking-widest ${isGradient ? "text-slate-350" : "text-slate-400"}`}>ICT Computer Lab</span>
              <span className={`text-2xs font-bold bg-white px-2 py-0.5 rounded border border-slate-100 mt-1 ${isGradient ? "text-slate-700" : "text-slate-550"}`}>Image Pending</span>
            </div>
          </div>

          {/* Card 4: Central Reading Library */}
          <div className={`group rounded-2xl overflow-hidden shadow-xs transition-all duration-300 relative aspect-[4/3] flex flex-col items-center justify-center border ${
            isGradient
              ? "bg-slate-900/40 border-white/10 hover:bg-slate-900/60"
              : "bg-slate-50 border-slate-100 hover:shadow-md hover:bg-white"
          }`}>
            <div className="absolute inset-0 bg-radial-gradient(#e2e8f0_1px,transparent_1px) background-size-[16px_16px] opacity-60"></div>
            <div className="relative z-10 flex flex-col items-center gap-2 p-4 text-center">
              <div className={`p-3 rounded-full shadow-2xs group-hover:scale-110 transition-all duration-300 ${
                isGradient ? "bg-slate-950 text-amber-400" : "bg-white text-slate-400 group-hover:text-amber-500"
              }`}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <span className={`text-3xs font-semibold uppercase tracking-widest ${isGradient ? "text-slate-350" : "text-slate-400"}`}>Central Library</span>
              <span className={`text-2xs font-bold bg-white px-2 py-0.5 rounded border border-slate-100 mt-1 ${isGradient ? "text-slate-700" : "text-slate-550"}`}>Image Pending</span>
            </div>
          </div>

          {/* Card 5: Science & Teaching Laboratory */}
          <div className={`group rounded-2xl overflow-hidden shadow-xs transition-all duration-300 relative aspect-[4/3] flex flex-col items-center justify-center border ${
            isGradient
              ? "bg-slate-900/40 border-white/10 hover:bg-slate-900/60"
              : "bg-slate-50 border-slate-100 hover:shadow-md hover:bg-white"
          }`}>
            <div className="absolute inset-0 bg-radial-gradient(#e2e8f0_1px,transparent_1px) background-size-[16px_16px] opacity-60"></div>
            <div className="relative z-10 flex flex-col items-center gap-2 p-4 text-center">
              <div className={`p-3 rounded-full shadow-2xs group-hover:scale-110 transition-all duration-300 ${
                isGradient ? "bg-slate-950 text-amber-400" : "bg-white text-slate-400 group-hover:text-amber-500"
              }`}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <span className={`text-3xs font-semibold uppercase tracking-widest ${isGradient ? "text-slate-350" : "text-slate-400"}`}>Science & Psychology Lab</span>
              <span className={`text-2xs font-bold bg-white px-2 py-0.5 rounded border border-slate-100 mt-1 ${isGradient ? "text-slate-700" : "text-slate-550"}`}>Image Pending</span>
            </div>
          </div>

          {/* Card 6: Seminar Auditorium */}
          <div className={`group rounded-2xl overflow-hidden shadow-xs transition-all duration-300 relative aspect-[4/3] flex flex-col items-center justify-center border ${
            isGradient
              ? "bg-slate-900/40 border-white/10 hover:bg-slate-900/60"
              : "bg-slate-50 border-slate-100 hover:shadow-md hover:bg-white"
          }`}>
            <div className="absolute inset-0 bg-radial-gradient(#e2e8f0_1px,transparent_1px) background-size-[16px_16px] opacity-60"></div>
            <div className="relative z-10 flex flex-col items-center gap-2 p-4 text-center">
              <div className={`p-3 rounded-full shadow-2xs group-hover:scale-110 transition-all duration-300 ${
                isGradient ? "bg-slate-950 text-amber-400" : "bg-white text-slate-400 group-hover:text-amber-500"
              }`}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <span className={`text-3xs font-semibold uppercase tracking-widest ${isGradient ? "text-slate-350" : "text-slate-400"}`}>Seminar Auditorium</span>
              <span className={`text-2xs font-bold bg-white px-2 py-0.5 rounded border border-slate-100 mt-1 ${isGradient ? "text-slate-700" : "text-slate-550"}`}>Image Pending</span>
            </div>
          </div>

        </div>
      </div>
    </SectionWrapper>
  );
}
