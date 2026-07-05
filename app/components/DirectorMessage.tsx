import Link from "next/link";

export default function DirectorMessage() {
  return (
    <section className="bg-blue-950 text-white py-16 md:py-24 relative overflow-hidden">
      {/* Subtle decorative background glow */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Avatar */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group">
              {/* Glow ring */}
              <div className="absolute -inset-1 bg-gradient-to-tr from-amber-500 to-blue-600 rounded-full blur-md opacity-30 group-hover:opacity-50 transition duration-1000"></div>
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full bg-slate-300 border-4 border-white/10 shadow-2xl overflow-hidden flex items-end justify-center">
                {/* High quality silhouette SVG */}
                <svg className="w-4/5 h-4/5 text-slate-500 translate-y-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Right Column: Message */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block mb-2">
                Welcome to SMMI
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white tracking-tight">
                Director&apos;s Message
              </h2>
              <div className="w-16 h-1 bg-amber-500 mx-auto lg:mx-0 mt-3 rounded-full"></div>
            </div>

            <div className="space-y-4 text-blue-100/90 text-sm md:text-base leading-relaxed">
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
                className="inline-flex items-center gap-2 border border-white/20 hover:border-amber-400 text-white hover:text-amber-400 px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/5 group"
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
