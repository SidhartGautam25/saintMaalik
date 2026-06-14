"use client";

import { useState } from "react";

const documents = [
  {
    id: 1,
    title: "Admission Application Form 2026-27",
    description:
      "Official registration form for offline undergraduate and postgraduate courses admissions. Please fill in block letters.",
    fileName: "application-form.pdf",
    filePath: "/documents/application-form.pdf",
    fileSize: "1.2 KB",
    fileType: "PDF",
    category: "Admissions",
    publishDate: "June 08, 2026",
  },
  {
    id: 2,
    title: "Monthly Attendance Report - May 2026",
    description:
      "Student attendance list for all programs. Check percentage eligibility for the upcoming semester examinations.",
    fileName: "attendance-report-may-2026.csv",
    filePath: "/documents/attendance-report-may-2026.csv",
    fileSize: "720 B",
    fileType: "CSV",
    category: "Attendance",
    publishDate: "June 14, 2026",
  },
  {
    id: 3,
    title: "Monthly Attendance Report - April 2026",
    description:
      "Attendance report records for the month of April 2026. Useful for checking attendance trends and appeals.",
    fileName: "attendance-report-april-2026.csv",
    filePath: "/documents/attendance-report-april-2026.csv",
    fileSize: "700 B",
    fileType: "CSV",
    category: "Attendance",
    publishDate: "June 01, 2026",
  },
  {
    id: 4,
    title: "College Prospectus 2026-27",
    description:
      "Comprehensive information guide containing detailed course outlines, fee structure, academic faculty, and college regulations.",
    fileName: "college-prospectus.pdf",
    filePath: "/documents/college-prospectus.pdf",
    fileSize: "1.5 KB",
    fileType: "PDF",
    category: "Academic",
    publishDate: "May 20, 2026",
  },
];

export default function Downloads() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Admissions", "Attendance", "Academic"];

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch =
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.fileType.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || doc.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">
            Downloads Center
          </span>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 tracking-tight mt-2">
            Academic & Administrative Documents
          </h1>
          <p className="text-sm md:text-base text-slate-600 mt-3 max-w-xl mx-auto">
            Access and download college registration forms, monthly attendance lists, curricula, syllabus schemes, and timetables.
          </p>
          <div className="w-12 h-1 bg-amber-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Search and Filter Controls */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-xs mb-8 space-y-4 md:space-y-0 md:flex md:items-center md:justify-between md:gap-4">
          
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search documents by name, keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-900/10 focus:border-blue-900 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                  selectedCategory === cat
                    ? "bg-blue-900 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Documents Listing */}
        {filteredDocuments.length > 0 ? (
          <>
            {/* Desktop Table View */}
            <div className="hidden md:block bg-white rounded-2xl border border-slate-100 shadow-xs overflow-hidden">
              <table className="min-w-full divide-y divide-slate-100">
                <thead className="bg-slate-50 text-left text-2xs font-bold text-slate-500 uppercase tracking-widest">
                  <tr>
                    <th scope="col" className="px-6 py-4">Document Title</th>
                    <th scope="col" className="px-6 py-4">Category</th>
                    <th scope="col" className="px-6 py-4">Publish Date</th>
                    <th scope="col" className="px-6 py-4">File Details</th>
                    <th scope="col" className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredDocuments.map((doc) => (
                    <tr key={doc.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-5 max-w-md">
                        <div className="font-bold text-slate-900">{doc.title}</div>
                        <div className="text-xs text-slate-500 mt-1 leading-relaxed">{doc.description}</div>
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-2xs font-bold ${
                          doc.category === "Attendance"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                            : doc.category === "Admissions"
                            ? "bg-amber-50 text-amber-700 border border-amber-100"
                            : "bg-blue-50 text-blue-700 border border-blue-100"
                        }`}>
                          {doc.category}
                        </span>
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap text-slate-500 text-xs">
                        {doc.publishDate}
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap text-xs text-slate-600 font-mono">
                        <span className="font-bold text-slate-800">{doc.fileType}</span> ({doc.fileSize})
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap text-right">
                        <a
                          href={doc.filePath}
                          download={doc.fileName}
                          className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-900 text-white rounded-lg text-xs font-bold hover:bg-blue-800 shadow-xs hover:shadow-md transition-all"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                          </svg>
                          Download
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card Grid View */}
            <div className="md:hidden space-y-4">
              {filteredDocuments.map((doc) => (
                <div key={doc.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-4">
                  <div className="flex justify-between items-start">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-3xs font-bold uppercase tracking-wider ${
                      doc.category === "Attendance"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                        : doc.category === "Admissions"
                        ? "bg-amber-50 text-amber-700 border border-amber-100"
                        : "bg-blue-50 text-blue-700 border border-blue-100"
                    }`}>
                      {doc.category}
                    </span>
                    <span className="text-3xs text-slate-400 font-mono uppercase">
                      {doc.fileType} • {doc.fileSize}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900 text-base leading-snug">{doc.title}</h3>
                    <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{doc.description}</p>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-50 pt-3 text-2xs text-slate-500">
                    <div>
                      Published: <span className="font-medium text-slate-700">{doc.publishDate}</span>
                    </div>
                    <a
                      href={doc.filePath}
                      download={doc.fileName}
                      className="inline-flex items-center gap-1 bg-blue-900 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-blue-800 transition-colors"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      Download
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-100 shadow-xs max-w-md mx-auto">
            <div className="bg-slate-100 text-slate-400 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-bold text-slate-900 text-lg">No documents found</h3>
            <p className="text-xs text-slate-500 mt-2">
              We couldn&apos;t find any documents matching &quot;{searchQuery}&quot; in the &quot;{selectedCategory}&quot; category. Try refining your search query.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="mt-4 text-xs font-bold text-blue-900 hover:underline"
            >
              Reset Search & Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
