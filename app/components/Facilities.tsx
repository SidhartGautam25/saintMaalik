import { themeConfig } from "../config/theme";
import SectionWrapper from "./SectionWrapper";

const campusFacilities = [
  {
    name: "Modern ICT Lab",
    description: "Equipped with high-speed internet, modern computers, and teaching software for digital literacy.",
    iconPath: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    )
  },
  {
    name: "Well-Stocked Library",
    description: "Thousands of books, journals, encyclopedias, and digital databases for research and studies.",
    iconPath: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    )
  },
  {
    name: "Science & Psychology Labs",
    description: "Practical experimentation zones with modern instruments, apparatus, and testing tools.",
    iconPath: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
    )
  },
  {
    name: "Spacious Seminar Hall",
    description: "State-of-the-art auditorium for guest lectures, cultural gatherings, and interactive seminars.",
    iconPath: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    )
  },
  {
    name: "Sports & Fitness Ground",
    description: "A wide playground facilitating track events, indoor-outdoor games, and teacher physical training.",
    iconPath: (
      <>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </>
    )
  },
  {
    name: "Smart Audio-Visual Classrooms",
    description: "Spacious classrooms featuring overhead projectors, premium audio aids, and whiteboards.",
    iconPath: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    )
  }
];

export default function Facilities() {
  const theme = themeConfig.facilities;

  return (
    <SectionWrapper theme={theme}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-2xs font-extrabold uppercase tracking-widest text-[#0066ff]">
            Infrastructure
          </span>
          <p className="text-3xl font-serif font-bold tracking-tight text-blue-950 mt-2">
            State-of-the-Art Facilities
          </p>
          <div className="w-12 h-1 bg-[#0066ff] mx-auto mt-4 rounded-full"></div>
          <p className="text-xs mt-4 max-w-xl mx-auto leading-relaxed text-slate-600">
            Our campus provides an enriching academic ecosystem equipped with resources to foster modern teaching methodologies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {campusFacilities.map((fac, idx) => (
            <div
              key={idx}
              className="group p-6 rounded-2xl transition-all duration-300 flex flex-col items-start bg-white border border-blue-200/30 shadow-md shadow-blue-200/20 hover:shadow-lg hover:shadow-blue-300/35 hover:scale-[1.01]"
            >
              <div className="mb-4 w-12 h-12 rounded-xl flex items-center justify-center border transition-colors shadow-2xs bg-[#dbebff] border-blue-100 text-[#0066ff]">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {fac.iconPath}
                </svg>
              </div>
              <h3 className="text-lg font-bold mb-2 font-serif text-blue-950 group-hover:text-[#0066ff] transition-colors">
                {fac.name}
              </h3>
              <p className="text-xs leading-relaxed text-slate-650">
                {fac.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
