import Image from "next/image";
import Link from "next/link";

export default function Home() {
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
      <section className="relative bg-slate-900 text-white min-h-[460px] md:min-h-[520px] flex items-center overflow-hidden">
        {/* Background Image with overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/college-campus.png"
            alt="Saint Maalik College Campus Building"
            fill
            className="object-cover object-center opacity-40 transition-transform duration-700 hover:scale-103"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-r from-slate-950 via-slate-900/90 to-transparent"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 flex flex-col items-start max-w-2xl lg:max-w-4xl">
          <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-6 animate-pulse">
            Admissions Open 2026 - 2027
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-white mb-6">
            Sant Maalik Memorial
            <span className="block text-amber-400 text-2xl md:text-3xl lg:text-4xl font-sans font-light tracking-wide mt-2">
              Institute (SMMI), Gaya
            </span>
          </h1>
          <p className="text-base md:text-lg text-slate-300 mb-8 max-w-xl leading-relaxed">
            Recognised by NCTE and Ministry of Human Resource Development, Govt. of India & Govt. of Bihar. Dedicated to preparing a solid base for future teachers.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/downloads"
              className="px-6 py-3 bg-amber-500 text-slate-950 font-semibold rounded-md shadow-md hover:bg-amber-400 transition-all duration-200 text-sm flex items-center gap-2"
            >
              <span>Download Application Form</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 border border-slate-400 text-white font-medium rounded-md hover:bg-white/10 hover:border-white transition-all duration-200 text-sm"
            >
              Contact Admissions
            </Link>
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
    </div>
  );
}
