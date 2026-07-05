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

export default function AcademicPrograms() {
  return (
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
  );
}
