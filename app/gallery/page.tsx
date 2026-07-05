"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function GalleryPage() {
  const slideshowImages = [
    "/images/gallary/image_1.png",
    "/images/gallary/image_2.png",
    "/images/gallary/image_3.png",
    "/images/gallary/image_4.png",
    "/images/gallary/image_5.png"
  ];

  const gridImages = [
    { src: "/images/gallary/image_6.png", title: "Chemistry/Science Laboratory" },
    { src: "/images/gallary/image_7.png", title: "Main Glass Facade Building" },
    { src: "/images/gallary/image_8.png", title: "Auditorium & Lecture Hall" },
    { src: "/images/gallary/image_9.png", title: "Classroom Activities" },
    { src: "/images/gallary/image_10.png", title: "ICT computer Laboratory" },
    { src: "/images/gallary/image_11.png", title: "Pedagogy Seminar Session" },
    { src: "/images/gallary/image_12.png", title: "Student Interaction" },
    { src: "/images/gallary/image_13.png", title: "Teacher Training Class" },
    { src: "/images/gallary/image_14.png", title: "College Outing Activities" },
    { src: "/images/gallary/image_15.png", title: "Practical Science Projects" }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-advance slideshow every 3.5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slideshowImages.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [slideshowImages.length]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + slideshowImages.length) % slideshowImages.length);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % slideshowImages.length);
  };

  return (
    <div className="flex-grow">
        {/* Title Hero */}
        <section className="relative bg-gradient-to-br from-[#acd0ff] via-[#dbebff] to-[#f3f8ff] text-slate-900 py-12 md:py-16 overflow-hidden border-b border-blue-200/50">
          <div className="absolute right-[-100px] top-[-50px] w-[350px] h-[350px] opacity-20 pointer-events-none">
            <svg className="w-full h-full text-blue-500" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="0.5">
              <circle cx="100" cy="100" r="80" />
              <circle cx="100" cy="100" r="50" strokeDasharray="3 3" />
            </svg>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <span className="text-2xs font-extrabold uppercase tracking-widest text-[#0066ff]">
              Visual Showcase
            </span>
            <h1 className="text-4xl font-serif font-bold text-blue-950 mt-1">
              Campus Gallery
            </h1>
            <div className="w-12 h-1 bg-[#0066ff] mx-auto mt-3 rounded-full"></div>
            <p className="text-xs mt-3 max-w-xl mx-auto leading-relaxed text-slate-655">
              Explore photo highlights from our interactive workshops, state-of-the-art facilities, campus events, and teacher training sessions.
            </p>
          </div>
        </section>

        {/* Central Slideshow Section */}
        <section className="py-12 bg-white border-b border-slate-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-6">
              <h2 className="text-lg font-bold font-serif text-blue-950">Featured Campus Highlights</h2>
              <p className="text-3xs text-slate-500 mt-0.5">Auto-advancing slides showing our vibrant student pedagogy training</p>
            </div>

            {/* Main Slideshow Frame */}
            <div className="relative h-[300px] sm:h-[400px] md:h-[480px] rounded-2xl overflow-hidden border-4 border-slate-100 shadow-lg bg-slate-900 group">
              {slideshowImages.map((src, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <div
                    key={idx}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                      isActive ? "opacity-100 z-10" : "opacity-0 z-0"
                    }`}
                  >
                    <Image
                      src={src}
                      alt={`Featured slide ${idx + 1}`}
                      fill
                      className="object-cover"
                      priority={idx === 0}
                      sizes="(max-width: 1024px) 100vw, 80vw"
                    />
                    {/* Shadow overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/25"></div>
                  </div>
                );
              })}

              {/* Navigation Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-colors group-hover:scale-105 active:scale-95"
                type="button"
                aria-label="Previous image"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-colors group-hover:scale-105 active:scale-95"
                type="button"
                aria-label="Next image"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>

              {/* Indicator Dots */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                {slideshowImages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    type="button"
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      idx === currentIndex ? "bg-white w-5" : "bg-white/50"
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Other Images Grid Section */}
        <section className="py-16 md:py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-xl font-bold font-serif text-blue-950">More Highlights & Activities</h2>
              <div className="w-10 h-0.5 bg-[#0066ff] mx-auto mt-2"></div>
            </div>

            {/* Thumbnail Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
              {gridImages.map((img, idx) => (
                <div
                  key={idx}
                  className="group relative h-[200px] md:h-[220px] rounded-[1.25rem] overflow-hidden border-4 border-white shadow-md shadow-blue-200/20 bg-white hover:shadow-lg hover:shadow-blue-300/25 transition-all duration-300 hover:scale-[1.01]"
                >
                  <Image
                    src={img.src}
                    alt={img.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 30vw"
                  />
                  {/* Hover Caption Card overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <p className="text-xs font-semibold text-white tracking-wide">{img.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
    </div>
  );
}
