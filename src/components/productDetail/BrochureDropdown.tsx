"use client";

import React, { useState, useRef, useEffect } from "react";

const BROCHURE_LANGUAGES = [
  { label: "English", code: "en" },
  { label: "Hindi", code: "hi" },
  { label: "Kannada", code: "kn" },
  { label: "Tamil", code: "ta" },
  { label: "Telugu", code: "te" },
];

const BrochureDropdown = () => {
  const [brochureOpen, setBrochureOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setBrochureOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleDownloadBrochure = (langCode: string, langLabel: string) => {
    const link = document.createElement("a");
    link.href = `/VyomaBioSolutionsPvtLtd-Brochure.pdf`;
    link.download = `VyomaBioSolutionsPvtLtd-Brochure-${langLabel}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setBrochureOpen(false);
  };

  return (
    <div className="relative w-full sm:w-auto" ref={dropdownRef}>
      <button
        onClick={() => setBrochureOpen((prev) => !prev)}
        className="bg-[#EABE0D] text-white font-semibold text-sm px-[35px] py-[15px] hover:bg-[#d4af2b] transition-colors w-full sm:w-auto flex items-center justify-center gap-2"
      >
        Product Brochure
        <svg
          className={`w-4 h-4 transition-transform duration-200 ${
            brochureOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {brochureOpen && (
        <div className="absolute left-0 sm:left-auto sm:right-0 mt-1 w-48 bg-white border border-[#0A0A0A1A] shadow-lg z-50">
          {BROCHURE_LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleDownloadBrochure(lang.code, lang.label)}
              className="w-full text-left px-4 py-3 text-sm font-medium text-[#0A0A0A] hover:bg-[#EABE0D]/10 hover:text-[#B48E1C] transition-colors flex items-center gap-2"
            >
              <svg
                className="w-4 h-4 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"
                />
              </svg>
              {lang.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default BrochureDropdown;
