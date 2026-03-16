import React from 'react';

export function ResearchToPracticeWave() {
  return (
    <div className="flex min-h-[700px] items-center justify-center bg-black p-4 py-20 font-sans select-none md:p-8">
      {/* Main Card Container */}
      <div className="relative w-full max-w-[1000px] overflow-hidden rounded-[1.5rem] border !border-[#2f2f2f] !bg-[#111111] pb-44 shadow-2xl">
        {/* Top Center Accent Line */}
        <div className="absolute left-1/2 top-0 h-[8px] w-32 -translate-x-1/2 bg-[#ff6350]" />

        {/* Text Content */}
        <div className="relative z-20 px-8 pt-16 text-center md:px-16">
          <h2 className="mb-4 text-[30px] font-medium tracking-wide !text-white md:text-[34px]">
            FROM RESEARCH TO PRACTICE
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-[15px] font-light leading-relaxed text-[#a0a0a0] md:text-[17px]">
            We believe knowledge should not only be published it should be taught, applied, and used
            to shape better policy and practice.
          </p>
          <p className="text-[16px] font-normal text-[#ff6350] md:text-[17px]">
            Our approach is simple but intentional:
          </p>
        </div>

        {/* Bottom Graphic & Icons Section */}
        <div className="absolute bottom-0 left-0 h-52 w-full">
          {/* Jagged Topographical SVG Background */}
          <svg
            className="absolute bottom-0 h-full w-full text-[#ff6350]"
            preserveAspectRatio="none"
            viewBox="0 0 1000 160"
          >
            <defs>
              <linearGradient id="bottomFade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ff6350" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#111111" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            {/* The jagged line simulating the image's topography */}
            <path
              d="M0,120 L30,123 L60,121 L100,125 L140,120 L180,118 
                 L250,95 
                 L290,105 L330,112 L370,108 L410,118 L460,105 
                 L500,80 
                 L540,95 L590,108 L640,112 L680,105 L720,115 
                 L750,95 
                 L800,108 L840,105 L890,118 L940,115 L1000,135 
                 L1000,160 L0,160 Z"
              fill="url(#bottomFade)"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="miter"
              strokeMiterlimit="10"
            />
          </svg>

          {/* Icons Overlay positioned perfectly over the SVG peaks */}
          <div className="absolute left-0 top-0 h-full w-full">
            {/* Research */}
            <div className="absolute bottom-10 left-[25%] flex -translate-x-1/2 flex-col items-center">
              <div className="z-10 mb-4 flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[#333333] bg-[#222222] shadow-lg">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#d1d1d1"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <circle cx="10" cy="13" r="3"></circle>
                  <line x1="12.12" y1="15.12" x2="15" y2="18"></line>
                </svg>
              </div>
              <span className="text-[14px] font-medium tracking-wide text-white">Research</span>
            </div>

            {/* Learning */}
            <div className="absolute bottom-14 left-[50%] flex -translate-x-1/2 flex-col items-center">
              <div className="z-10 mb-4 flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[#333333] bg-[#222222] shadow-lg">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#d1d1d1"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="18" height="12" rx="2" ry="2"></rect>
                  <line x1="12" y1="15" x2="12" y2="21"></line>
                  <line x1="8" y1="21" x2="16" y2="21"></line>
                  <path d="M16 8l-4 4-2-2"></path>
                  <circle cx="19" cy="18" r="1"></circle>
                  <circle cx="5" cy="18" r="1"></circle>
                </svg>
              </div>
              <span className="text-[14px] font-medium tracking-wide text-white">Learning</span>
            </div>

            {/* Application */}
            <div className="absolute bottom-10 left-[75%] flex -translate-x-1/2 flex-col items-center">
              <div className="z-10 mb-4 flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[#333333] bg-[#222222] shadow-lg">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#d1d1d1"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
                  <line x1="12" y1="18" x2="12.01" y2="18"></line>
                  <path d="M15 11h.01"></path>
                  <path d="M9 11h.01"></path>
                  <path d="M12 14l-2 2"></path>
                  <path d="M12 14l2 2"></path>
                </svg>
              </div>
              <span className="text-[14px] font-medium tracking-wide text-white">Application</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
