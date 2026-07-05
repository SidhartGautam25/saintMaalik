import Link from "next/link";
import { themeConfig } from "../config/theme";
import SectionWrapper from "./SectionWrapper";

export default function WelcomeSection() {
  const theme = themeConfig.welcomeSection;
  const isGradient = theme === "gradient";

  return (
    <SectionWrapper theme={theme}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left/Middle Column: Welcome & About (Image 3 Left Side) */}
          <div className="lg:col-span-7 bg-[#0b1229] border border-white/5 text-white p-8 md:p-10 rounded-[2rem] shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[580px]">
            {/* SVG Dot grid pattern (re-creating Image 3's yellow dot array) */}
            <div className="absolute right-4 bottom-4 w-28 h-20 opacity-30 pointer-events-none">
              <svg className="w-full h-full text-amber-500" viewBox="0 0 100 80" fill="currentColor">
                <circle cx="10" cy="10" r="1.5" />
                <circle cx="30" cy="10" r="1.5" />
                <circle cx="50" cy="10" r="1.5" />
                <circle cx="70" cy="10" r="1.5" />
                <circle cx="90" cy="10" r="1.5" />
                <circle cx="10" cy="30" r="1.5" />
                <circle cx="30" cy="30" r="1.5" />
                <circle cx="50" cy="30" r="1.5" />
                <circle cx="70" cy="30" r="1.5" />
                <circle cx="90" cy="30" r="1.5" />
                <circle cx="10" cy="50" r="1.5" />
                <circle cx="30" cy="50" r="1.5" />
                <circle cx="50" cy="50" r="1.5" />
                <circle cx="70" cy="50" r="1.5" />
                <circle cx="90" cy="50" r="1.5" />
                <circle cx="10" cy="70" r="1.5" />
                <circle cx="30" cy="70" r="1.5" />
                <circle cx="50" cy="70" r="1.5" />
                <circle cx="70" cy="70" r="1.5" />
                <circle cx="90" cy="70" r="1.5" />
              </svg>
            </div>

            <div className="space-y-6 relative z-10">
              {/* Gold Graduation Icon */}
              <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-400 border border-amber-500/20">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                </svg>
              </div>

              <span className="text-3xs font-extrabold uppercase tracking-widest text-slate-400 block">
                Welcome to
              </span>

              <h2 className="text-3xl md:text-4xl font-serif font-extrabold text-white tracking-tight leading-tight">
                Sant Maalik <span className="block text-amber-400">Memorial Institute</span>
              </h2>

              <p className="text-xs md:text-sm leading-relaxed text-slate-300">
                On the demand of fast multiplying needs of the hour, SMMI has been in efforts to cope-up with the prevailing set-up of the people&apos;s mind to prepare a solid base for trainees, enabling them to match with national and international competitive atmospheres. This institute leaves no stone unturned to achieve the goal by providing all facilities in the right direction.
              </p>

              {/* Quote Block with Double Quote Icon */}
              <div className="relative border-l-2 border-amber-500 pl-4 py-1 mt-6">
                <span className="absolute left-1.5 top-[-10px] text-amber-500/30 text-4xl font-serif font-extrabold select-none">“</span>
                <p className="text-xs text-amber-400/90 italic leading-relaxed">
                  Our curriculum aims at developing in the student teachers concepts, competencies, attitudes, and skills related to developmentally appropriate child-centred activities and play-based teacher training approaches.
                </p>
              </div>
            </div>

            {/* Bottom horizontal stats */}
            <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-6 mt-8 relative z-10">
              <div>
                <span className="block text-2xl font-bold text-white">25+</span>
                <span className="text-[9px] text-slate-400 uppercase tracking-wider font-semibold">Years Legacy</span>
              </div>
              <div className="border-x border-white/5 px-2">
                <span className="block text-2xl font-bold text-white">1,500+</span>
                <span className="text-[9px] text-slate-400 uppercase tracking-wider font-semibold">Active Trainees</span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-white">15:1</span>
                <span className="text-[9px] text-slate-400 uppercase tracking-wider font-semibold">Student Ratio</span>
              </div>
            </div>
          </div>

          {/* Right Column: Latest Announcements & Quick Links (Image 3 Right Side) */}
          <div className="lg:col-span-5 space-y-6">

            {/* Announcements Card (Image 3 Top Right) */}
            <div className="bg-white border border-slate-50 p-6 rounded-[2rem] shadow-md shadow-slate-200/40">
              <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
                {/* Yellow Bell Icon */}
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500">
                  <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                </div>
                <h3 className="font-extrabold text-blue-950 text-base">Latest Announcements</h3>
              </div>

              <div className="space-y-4">
                {/* Item 1 */}
                <div className="flex items-start gap-4 pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                  <div className="bg-amber-500/5 border border-amber-500/10 rounded-xl p-2 flex flex-col items-center justify-center w-12 h-12 shrink-0">
                    <span className="text-[9px] font-bold text-amber-700 uppercase tracking-widest leading-none">JUN</span>
                    <span className="text-base font-extrabold text-blue-950 leading-none mt-1">14</span>
                  </div>
                  <div className="space-y-1">
                    <Link href="/downloads" className="block text-xs font-bold text-blue-950 hover:text-amber-600 leading-snug transition-colors">
                      May 2026 Monthly Attendance Report Published
                    </Link>
                    <p className="text-[11px] text-slate-500 leading-relaxed">Students can download the attendance list to verify exam eligibility.</p>
                  </div>
                </div>

                {/* Item 2 */}
                <div className="flex items-start gap-4 pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                  <div className="bg-amber-500/5 border border-amber-500/10 rounded-xl p-2 flex flex-col items-center justify-center w-12 h-12 shrink-0">
                    <span className="text-[9px] font-bold text-amber-700 uppercase tracking-widest leading-none">JUN</span>
                    <span className="text-base font-extrabold text-blue-950 leading-none mt-1">08</span>
                  </div>
                  <div className="space-y-1">
                    <Link href="/downloads" className="block text-xs font-bold text-blue-950 hover:text-amber-600 leading-snug transition-colors">
                      Admission Application Form 2026-27 is Online
                    </Link>
                    <p className="text-[11px] text-slate-500 leading-relaxed">Download and submit the offline application form before July 15th.</p>
                  </div>
                </div>

                {/* Item 3 */}
                <div className="flex items-start gap-4 last:border-0">
                  <div className="bg-amber-500/5 border border-amber-500/10 rounded-xl p-2 flex flex-col items-center justify-center w-12 h-12 shrink-0">
                    <span className="text-[9px] font-bold text-amber-700 uppercase tracking-widest leading-none">MAY</span>
                    <span className="text-base font-extrabold text-blue-950 leading-none mt-1">25</span>
                  </div>
                  <div className="space-y-1">
                    <Link href="/downloads" className="block text-xs font-bold text-blue-950 hover:text-amber-600 leading-snug transition-colors">
                      Even Semester Exam Time Table Released
                    </Link>
                    <p className="text-[11px] text-slate-500 leading-relaxed">Download schedule for examinations starting July 2026.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Downloads Quick Card (Image 3 Bottom Right) */}
            <div className="bg-[#0e2c6c] text-white p-6 rounded-[2rem] relative overflow-hidden shadow-lg shadow-blue-900/10 flex flex-col justify-between min-h-[200px]">
              <div className="relative z-10 space-y-4">
                <div className="flex items-center gap-2">
                  {/* Book Icon in Gold */}
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400">
                    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <h3 className="text-base font-serif font-bold">Academic Resources</h3>
                </div>
                
                <p className="text-xs text-blue-100/80 leading-relaxed">
                  Access syllabus guides, academic calendars, PDF prospectus, and past attendance list files.
                </p>
              </div>

              <div className="relative z-10 pt-4">
                <Link
                  href="/downloads"
                  className="w-full inline-flex items-center justify-center gap-2 text-xs font-extrabold bg-amber-500 text-slate-950 py-3 rounded-xl hover:bg-amber-400 transition-colors shadow-md shadow-amber-500/10 group"
                >
                  <span>Go to Downloads Center</span>
                  <svg className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>

              {/* Watermark Logo */}
              <div className="absolute right-[-15px] bottom-[-15px] text-blue-800/10 w-28 h-28 pointer-events-none">
                <svg fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
            </div>

          </div>

        </div>
      </div>
    </SectionWrapper>
  );
}
