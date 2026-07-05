import { themeConfig } from "../config/theme";
import SectionWrapper from "./SectionWrapper";

const recognitionItems = [
  {
    title: "NCTE Recognized",
    description: "Recognised by National Council for Teacher Education (NCTE), Govt. of India.",
    icon: (
      <svg className="w-6 h-6 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: "MHRD Approved",
    description: "Approved by Ministry of Human Resource Development, Govt. of India & Govt. of Bihar.",
    icon: (
      <svg className="w-6 h-6 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    title: "Managed by Trust",
    description: "Managed by the Maalik Memorial Socio Economic Development Trust.",
    icon: (
      <svg className="w-6 h-6 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    title: "Teacher Training",
    description: "Aims to prepare trained teachers to match national and international competitive standards.",
    icon: (
      <svg className="w-6 h-6 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
];

export default function Credentials() {
  const theme = themeConfig.credentials;
  const isGradient = theme === "gradient";

  return (
    <SectionWrapper theme={theme}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className={`text-2xs font-extrabold uppercase tracking-widest mb-3 ${isGradient ? "text-amber-455" : "text-amber-500"}`}>
            Credentials & Affiliations
          </h2>
          <p className={`text-3xl font-serif font-bold tracking-tight ${isGradient ? "text-white" : "text-blue-950"}`}>
            A Recognized Center of Excellence
          </p>
          <div className="w-12 h-1 bg-amber-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {recognitionItems.map((item, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-[1.5rem] transition-all duration-300 ${
                isGradient
                  ? "bg-slate-900/40 backdrop-blur-md border border-white/10 hover:bg-slate-900/60"
                  : "bg-white border border-slate-50 shadow-md shadow-slate-200/50 hover:shadow-lg hover:shadow-slate-300/40"
              }`}
            >
              <div className={`mb-4 w-12 h-12 rounded-full flex items-center justify-center shadow-2xs ${
                isGradient 
                  ? "bg-slate-950/60 border border-white/10" 
                  : "bg-amber-500/10"
              }`}>
                {item.icon}
              </div>
              <h3 className={`text-lg font-bold mb-2 ${isGradient ? "text-white" : "text-blue-950"}`}>{item.title}</h3>
              <p className={`text-xs leading-relaxed ${isGradient ? "text-slate-300" : "text-slate-600"}`}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
