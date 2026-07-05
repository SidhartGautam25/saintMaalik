import Image from "next/image";
import Link from "next/link";
import { themeConfig } from "../config/theme";
import SectionWrapper from "./SectionWrapper";

export default function LifeAtSMMI() {
  const theme = themeConfig.lifeAtSMMI;

  return (
    <SectionWrapper theme={theme}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          {/* Top Bubble School Icon */}
          <div className="flex justify-center mb-4">
            <div className="w-10 h-10 rounded-full bg-[#dbebff] border border-blue-100 flex items-center justify-center text-[#0066ff] shadow-sm">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-blue-950">
            Campus <span className="text-[#0066ff]">Life in Action</span>
          </h2>
          <div className="w-10 h-1 bg-[#0066ff] mx-auto mt-3.5 rounded-full"></div>
          <p className="text-xs mt-4 max-w-xl mx-auto leading-relaxed text-slate-655">
            Explore moments that capture our vibrant campus life, diverse activities, and academic experiences.
          </p>
        </div>

        {/* Mockup Gallery Grid Container */}
        <div className="space-y-6">
          {/* Top Part: Left Tall & Right Grid Stack */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Column: 1 Tall Vertical Card (image_1) */}
            <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-[400px] rounded-[1.25rem] overflow-hidden border-4 border-white shadow-md shadow-blue-200/20 bg-white">
              <Image
                src="/images/gallary/image_1.png"
                alt="Vibrant Campus Building"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority
              />
            </div>

            {/* Right Column: Library, Walkway and Wide Lawn underneath */}
            <div className="lg:col-span-7 grid grid-cols-12 gap-6">
              {/* Library / Classroom Table (image_3) */}
              <div className="col-span-12 sm:col-span-7 relative h-[185px] rounded-[1.25rem] overflow-hidden border-4 border-white shadow-md shadow-blue-200/20 bg-white">
                <Image
                  src="/images/gallary/image_3.png"
                  alt="Modern ICT Classroom/Library"
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 35vw"
                />
              </div>

              {/* Building Walkway / Garden (image_5) */}
              <div className="col-span-12 sm:col-span-5 relative h-[185px] rounded-[1.25rem] overflow-hidden border-4 border-white shadow-md shadow-blue-200/20 bg-white">
                <Image
                  src="/images/gallary/image_5.png"
                  alt="Beautiful Walkway"
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 25vw"
                />
              </div>

              {/* Campus Lawn / Gardens underneath (image_4) */}
              <div className="col-span-12 relative h-[190px] rounded-[1.25rem] overflow-hidden border-4 border-white shadow-md shadow-blue-200/20 bg-white">
                <Image
                  src="/images/gallary/image_4.png"
                  alt="Lush Campus Gardens"
                  fill
                  className="object-cover"
                  sizes="60vw"
                />
              </div>
            </div>
          </div>

          {/* Bottom Part: 3 Equal Horizontal Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Science / Chemistry Lab (image_6) */}
            <div className="relative h-[190px] rounded-[1.25rem] overflow-hidden border-4 border-white shadow-md shadow-blue-200/20 bg-white">
              <Image
                src="/images/gallary/image_6.png"
                alt="Science Chemistry Lab"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 30vw"
              />
            </div>

            {/* Glass Building Facade (image_7) */}
            <div className="relative h-[190px] rounded-[1.25rem] overflow-hidden border-4 border-white shadow-md shadow-blue-200/20 bg-white">
              <Image
                src="/images/gallary/image_7.png"
                alt="Glass Building Frontage"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 30vw"
              />
            </div>

            {/* Seminar Hall / Auditorium (image_8) */}
            <div className="relative h-[190px] rounded-[1.25rem] overflow-hidden border-4 border-white shadow-md shadow-blue-200/20 bg-white">
              <Image
                src="/images/gallary/image_8.png"
                alt="Lecture Hall and Auditorium"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 30vw"
              />
            </div>
          </div>
        </div>

        {/* CTA Button Block */}
        <div className="flex justify-center mt-10">
          <Link
            href="/gallery"
            className="bg-[#0066ff] hover:bg-[#0052cc] text-white font-bold py-3.5 px-7 rounded-lg shadow-md shadow-blue-500/10 flex items-center gap-2 text-xs transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>See Our Full Gallery</span>
            <svg className="w-3.5 h-3.5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>

      </div>
    </SectionWrapper>
  );
}
