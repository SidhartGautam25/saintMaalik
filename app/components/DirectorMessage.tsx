import Link from "next/link";

export default function DirectorMessage() {
  return (
    <section id="director-message" className="relative bg-[#0b1a36] text-white py-16 md:py-24 border-b border-blue-950/60 overflow-hidden">
      {/* Soft ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
      
      {/* Decorative wireframe circle on right */}
      <div className="absolute right-[-120px] top-[10%] w-[450px] h-[450px] opacity-10 pointer-events-none">
        <svg className="w-full h-full text-blue-400" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="0.5">
          <circle cx="100" cy="100" r="85" />
          <circle cx="100" cy="100" r="60" strokeDasharray="3 3" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Avatar */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative">
              {/* Normal Avatar Container */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full overflow-hidden flex items-end justify-center border-4 border-slate-600 bg-slate-800/80 shadow-lg">
                {/* High quality silhouette SVG */}
                <svg className="w-4/5 h-4/5 translate-y-4 text-slate-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Right Column: Message */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div>
              <span className="text-2xs font-extrabold uppercase tracking-widest block mb-2 text-amber-400">
                Welcome to SMMI
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-white">
                Director&apos;s Message
              </h2>
              <div className="w-16 h-1 bg-amber-400 mx-auto lg:mx-0 mt-3 rounded-full"></div>
            </div>

            <div className="space-y-4 text-xs md:text-sm leading-relaxed text-blue-100/90">
              <p>
                We aim to work for equipping our students with the best of skill sets, knowledge, and a winning attitude to avail all opportunities locally, as well as worldwide, and build a great future for our country and the world at large. At the same time, they need to fulfill their dreams by shaping their own destiny.
              </p>
              <p>
                We are committed to creating pathways that connect human potential to reality, promise to performance, and ambition to achievement, in order to bridge the gap between the demand and supply of skilled manpower, in terms of quality and quantity, to ensure incessant economic growth.
              </p>
            </div>

            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border px-6 py-2.5 rounded-full text-xs font-bold transition-all duration-300 hover:shadow-md bg-transparent border-white/20 hover:border-amber-400 text-white hover:text-amber-400 hover:shadow-amber-400/10 group"
              >
                <span>Read More</span>
                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
