import Link from "next/link";

export default function WelcomeSection() {
  return (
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
  );
}
