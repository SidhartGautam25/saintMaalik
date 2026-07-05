import Link from "next/link";
import { themeConfig } from "../config/theme";
import SectionWrapper from "./SectionWrapper";

const academicPrograms = [
  {
    title: "Bachelor of Education (B.Ed.)",
    duration: "2 Years (Regular)",
    intake: "100 Seats",
    affiliation: "NCTE Recognized & Affiliated to Magadh University",
    eligibility: "Graduation or Post-graduation with minimum 50% marks (45% for reserved categories) in science/social science/humanities/commerce stream.",
    badge: "Bachelor Programme",
    icon: (
      <svg className="w-5 h-5 text-[#0066ff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
    icon: (
      <svg className="w-5 h-5 text-[#0066ff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 4a2 2 0 00-2-2v3a2 2 0 11-4 0V7a2 2 0 012-2h4a2 2 0 012 2v11a2 2 0 01-2 2z" />
      </svg>
    )
  }
];

export default function AcademicPrograms() {
  const theme = themeConfig.academicPrograms;
  const isGradient = theme === "gradient";

  return (
    <SectionWrapper theme={theme}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-2xs font-extrabold uppercase tracking-widest mb-3 text-blue-600">
            Academic Offerings
          </h2>
          <p className="text-3xl font-serif font-bold tracking-tight text-blue-950">
            Our Professional Programs
          </p>
          <div className="w-12 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
          <p className="text-xs mt-4 max-w-xl mx-auto leading-relaxed text-slate-600">
            Empowering students,teachers with government-approved B.Ed. and D.El.Ed. training courses to achieve teaching excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {academicPrograms.map((prog, idx) => (
            <div
              key={idx}
              className={`relative rounded-[1.5rem] p-6 md:p-8 transition-all duration-300 overflow-hidden flex flex-col justify-between group border bg-white border-blue-200/30 shadow-lg shadow-blue-200/35 hover:shadow-xl hover:shadow-blue-300/40`}
            >
              {/* Corner dot grid decorations (mockup style) */}
              {idx === 0 && (
                <div className="absolute left-3 bottom-3 w-16 h-12 opacity-15 pointer-events-none">
                  <svg className="w-full h-full text-blue-400" viewBox="0 0 100 80" fill="currentColor">
                    <circle cx="10" cy="10" r="1.5" /><circle cx="30" cy="10" r="1.5" /><circle cx="50" cy="10" r="1.5" />
                    <circle cx="10" cy="30" r="1.5" /><circle cx="30" cy="30" r="1.5" /><circle cx="50" cy="30" r="1.5" />
                    <circle cx="10" cy="50" r="1.5" /><circle cx="30" cy="50" r="1.5" /><circle cx="50" cy="50" r="1.5" />
                  </svg>
                </div>
              )}
              {idx === 1 && (
                <div className="absolute right-3 bottom-3 w-16 h-12 opacity-15 pointer-events-none">
                  <svg className="w-full h-full text-blue-400" viewBox="0 0 100 80" fill="currentColor">
                    <circle cx="50" cy="10" r="1.5" /><circle cx="70" cy="10" r="1.5" /><circle cx="90" cy="10" r="1.5" />
                    <circle cx="50" cy="30" r="1.5" /><circle cx="70" cy="30" r="1.5" /><circle cx="90" cy="30" r="1.5" />
                    <circle cx="50" cy="50" r="1.5" /><circle cx="70" cy="50" r="1.5" /><circle cx="90" cy="50" r="1.5" />
                  </svg>
                </div>
              )}

              <div className="space-y-6 relative z-10">
                {/* Top badges bar */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-md bg-[#dbebff] text-[#0066ff]">
                    {prog.badge}
                  </span>
                  
                  <div className="flex gap-2">
                    <span className="text-[10px] font-semibold px-2.5 py-1 rounded-md bg-[#e1eeff] text-[#0066ff] border border-blue-100/10">
                      {prog.duration}
                    </span>
                    <span className="text-[10px] font-semibold px-2.5 py-1 rounded-md bg-[#e8f1fc] text-[#4b5563]">
                      {prog.intake}
                    </span>
                  </div>
                </div>

                {/* Program title block */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 bg-[#dbebff] text-[#0066ff]">
                    {prog.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold tracking-tight text-blue-950 font-serif group-hover:text-[#0066ff] transition-colors">
                      {prog.title}
                    </h3>
                    <p className="text-3xs mt-1 font-medium text-slate-500">
                      {prog.affiliation}
                    </p>
                  </div>
                </div>

                {/* Eligibility block */}
                <div className="border-t pt-4 mt-4 space-y-2 border-slate-100">
                  <h4 className="text-[10px] font-bold text-[#0066ff] uppercase tracking-widest">Eligibility Criteria</h4>
                  <p className="text-xs leading-relaxed font-sans text-slate-600">
                    {prog.eligibility}
                  </p>
                </div>
              </div>

              {/* Bottom buttons bar */}
              <div className="pt-6 mt-6 border-t flex flex-wrap gap-3 items-center justify-between border-slate-100 relative z-10">
                <Link
                  href="/downloads"
                  className="text-xs font-semibold transition-colors flex items-center gap-1.5 text-[#0066ff] hover:text-[#0052cc]"
                >
                  <span>Download Course Prospectus</span>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                </Link>
                
                <Link
                  href="/contact"
                  className="text-xs font-bold px-4 py-2.5 rounded-lg bg-[#0066ff] hover:bg-[#0052cc] text-white transition-colors shadow-md shadow-blue-500/10 flex items-center gap-1.5"
                >
                  <span>Apply Now</span>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
