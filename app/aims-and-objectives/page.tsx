import Image from "next/image";

export const metadata = {
  title: "Aims & Objectives - Sant Maalik Memorial Institute",
  description: "Learn about the mission, pedagogical aims, and academic objectives of Sant Maalik Memorial Institute (SMMI).",
};

export default function AimsAndObjectivesPage() {
  const aims = [
    "Personalized training through Integral Pedagogy and mentoring.",
    "All round training that is intellectual, cultural, social, emotional, physical, aesthetic, moral and spiritual.",
    "In-service training for teachers.",
    "Use of IT communication media and innovative practices.",
    "Documentation and Research.",
    "Environment education for sustainability.",
    "Empowerment of subalterns including women."
  ];

  const objectives = [
    "To promote high standards of professional education in students so that they can use their potential to play a critical role in shaping the texture of society & nation as well.",
    "Fostering innovative, responsible & systematic integration of technology in education along with humanistic skills.",
    "Develop a good understanding, knowledge & technical skills to enable students to measure & manage performance in their concerned organizations.",
    "Develop skills for logistic development of learner.",
    "Develop skills in all the functional area of education & management by providing multiple opportunities for experience based learning.",
    "Provide such education that will influence thinking and achievements at their work place.",
    "Develop good conceptual understanding of contemporary skills & their application.",
    "Give an insight into the financial aspects of a business operation.",
    "Develop key management & tutorial skills.",
    "Build necessary skills, functional knowledge & attitude to enable students for smooth working in any environment."
  ];

  return (
    <div className="flex-grow">
      {/* Header Hero */}
        <section className="relative bg-gradient-to-br from-[#acd0ff] via-[#dbebff] to-[#f3f8ff] text-slate-900 py-16 md:py-20 overflow-hidden border-b border-blue-200/50">
          <div className="absolute left-[-150px] top-[-50px] w-[400px] h-[400px] opacity-20 pointer-events-none">
            <svg className="w-full h-full text-blue-500" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="0.5">
              <circle cx="100" cy="100" r="80" />
              <circle cx="100" cy="100" r="50" strokeDasharray="3 3" />
            </svg>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <span className="text-2xs font-extrabold uppercase tracking-widest text-[#0066ff]">
              About Our Mission
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-blue-950 mt-2">
              Our Aims & Objectives
            </h1>
            <div className="w-16 h-1 bg-[#0066ff] mx-auto mt-4 rounded-full"></div>
            <p className="text-sm mt-4 max-w-xl mx-auto leading-relaxed text-slate-655">
              Sant Maalik Memorial Institute is dedicated to fostering excellence in teacher training and pedagogy, equipping students with essential contemporary skills.
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              
              {/* Left Side: Lists */}
              <div className="lg:col-span-7 space-y-12">
                {/* Aims Block */}
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#dbebff] flex items-center justify-center text-[#0066ff]">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4" />
                      </svg>
                    </div>
                    <h2 className="text-2xl font-serif font-bold text-blue-950">Aims</h2>
                  </div>
                  <ul className="grid grid-cols-1 gap-4">
                    {aims.map((aim, idx) => (
                      <li key={idx} className="flex items-start gap-3 p-4 bg-white rounded-xl border border-blue-100/50 shadow-xs">
                        <div className="w-2 h-2 rounded-full bg-[#0066ff] mt-2 shrink-0"></div>
                        <span className="text-xs md:text-sm text-slate-650 leading-relaxed font-sans">{aim}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Objectives Block */}
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#dbebff] flex items-center justify-center text-[#0066ff]">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <h2 className="text-2xl font-serif font-bold text-blue-950">Objectives</h2>
                  </div>
                  <ul className="grid grid-cols-1 gap-4">
                    {objectives.map((obj, idx) => (
                      <li key={idx} className="flex items-start gap-3 p-4 bg-white rounded-xl border border-blue-100/50 shadow-xs">
                        <div className="w-2 h-2 rounded-full bg-[#0066ff] mt-2 shrink-0"></div>
                        <span className="text-xs md:text-sm text-slate-650 leading-relaxed font-sans">{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Side: Image Column */}
              <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
                <div className="relative h-[320px] md:h-[400px] rounded-2xl overflow-hidden border-4 border-white shadow-xl shadow-blue-200/35 bg-white group">
                  <Image
                    src="/images/college-campus.png"
                    alt="SMMI Campus Environment"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  {/* Soft overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/30 via-transparent to-transparent"></div>
                </div>

                {/* Info Card */}
                <div className="bg-white p-6 rounded-2xl border border-blue-100/60 shadow-md shadow-blue-200/20 text-center">
                  <p className="text-2xs font-bold text-[#0066ff] uppercase tracking-widest mb-2">Pedagogical Commitment</p>
                  <p className="text-xs leading-relaxed text-slate-600">
                    SMMI is committed to the values of holistic training, community integration, and technical preparation for modern education fields.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>
    </div>
  );
}
