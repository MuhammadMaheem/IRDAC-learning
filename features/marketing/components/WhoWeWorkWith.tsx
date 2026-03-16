import React from 'react';

export function WhoWeWorkWithSection() {
  return (
    <div className="relative flex min-h-[900px] w-full flex-col items-center overflow-hidden bg-[#050505] py-24 font-sans select-none z-0">
      {/* Curved Background - Left (Flipped) */}
      <img
        src="/images/abstract-background-design-rough-warm-middle-red-color%201.png"
        alt=""
        className="absolute left-0 top-0 -z-10 h-full w-[450px] scale-x-[-1] object-cover object-right opacity-80 pointer-events-none"
      />

      {/* Curved Background - Right */}
      <img
        src="/images/abstract-background-design-rough-warm-middle-red-color%201.png"
        alt=""
        className="absolute right-0 top-0 -z-10 h-full w-[450px] object-cover object-right opacity-80 pointer-events-none"
      />

      {/* Header Section */}
      <div className="relative z-10 flex w-full max-w-[800px] flex-col items-center px-6 text-center">
        <div className="mb-6 h-[6px] w-[120px] bg-[#fa6a58]" />

        <h2 className="mb-5 text-[32px] font-medium tracking-wide text-white md:text-[38px]">
          WHO WE WORK WITH
        </h2>

        <p className="max-w-3xl text-[15px] leading-[1.7] text-[#8e8e8e] md:text-[16px]">
          This research examines how tourism levy revenues are mobilized and deployed, and what this
          reveals about workforce investment priorities, institutional capacity, and the long-term
          sustainability of the tourism sector.
        </p>
      </div>

      {/* Diagram Section */}
      <div className="relative z-10 mt-20 flex h-[600px] w-full max-w-[700px] items-center justify-center">
        {/* Soft Red Center Glow */}
        <div className="absolute left-1/2 top-1/2 -z-10 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fa6a58] opacity-15 blur-[90px]" />

        <div className="absolute h-[500px] w-[500px] rounded-full border-[2px] border-[#2a2a2a]" />
        <div className="absolute h-[380px] w-[380px] rounded-full border-[2px] border-[#2a2a2a]" />
        <div className="absolute h-[260px] w-[260px] rounded-full border-[2px] border-[#2a2a2a]" />

        <div className="relative z-20 flex h-[110px] w-[110px] items-center justify-center rounded-[24px] bg-[#fa6a58] shadow-[0_0_50px_rgba(250,106,88,0.4)]">
          <svg
            width="60"
            height="60"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 60V28C12 16.9543 20.9543 8 32 8C43.0457 8 52 16.9543 52 28V60"
              stroke="white"
              strokeWidth="2.5"
            />
            <rect x="22" y="28" width="20" height="32" stroke="white" strokeWidth="2.5" />
            <path d="M22 28L32 18L42 28" stroke="white" strokeWidth="2.5" />
            <line x1="28" y1="36" x2="28" y2="60" stroke="white" strokeWidth="2.5" />
            <line x1="36" y1="36" x2="36" y2="60" stroke="white" strokeWidth="2.5" />
            <rect x="18" y="24" width="6" height="6" stroke="white" strokeWidth="2" />
            <rect x="40" y="24" width="6" height="6" stroke="white" strokeWidth="2" />
            <line x1="8" y1="60" x2="56" y2="60" stroke="white" strokeWidth="2.5" />
          </svg>
        </div>

        <div className="absolute left-[4%] top-[22%] flex items-center gap-4">
          <span className="w-[140px] text-right text-[14px] font-medium leading-snug text-[#fa6a58]">
            Development partners
            <br />
            and donors
          </span>
          <div className="relative z-10 flex h-[50px] w-[50px] items-center justify-center rounded-full border border-[#2a2a2a] bg-[#151515]">
            <img
              src="/Icons/team-leader%201.svg"
              alt="Team Leader"
              className="h-6 w-6 object-contain opacity-80"
            />
          </div>
        </div>

        <div className="absolute right-[6%] top-[21%] flex items-center gap-4">
          <div className="relative z-10 flex h-[50px] w-[50px] items-center justify-center rounded-full border border-[#2a2a2a] bg-[#151515]">
            <img
              src="/Icons/flight%201.svg"
              alt="Flight"
              className="h-6 w-6 object-contain opacity-80"
            />
          </div>
          <span className="w-[120px] text-left text-[14px] font-medium leading-snug text-[#fa6a58]">
            Tourism
            <br />
            boards and
            <br />
            authorities
          </span>
        </div>

        <div className="absolute left-[3%] top-[62%] flex items-center gap-4">
          <span className="w-[140px] text-right text-[14px] font-medium leading-snug text-[#fa6a58]">
            TVET and training
            <br />
            institutions
          </span>
          <div className="relative z-10 flex h-[50px] w-[50px] items-center justify-center rounded-full border border-[#2a2a2a] bg-[#151515]">
            <img
              src="/Icons/training%201.svg"
              alt="Training"
              className="h-6 w-6 object-contain opacity-80"
            />
          </div>
        </div>

        <div className="absolute right-[4%] top-[62%] flex items-center gap-4">
          <div className="relative z-10 flex h-[50px] w-[50px] items-center justify-center rounded-full border border-[#2a2a2a] bg-[#151515]">
            <img
              src="/Icons/governance%201.svg"
              alt="Governance"
              className="h-6 w-6 object-contain opacity-80"
            />
          </div>
          <span className="w-[120px] text-left text-[14px] font-medium leading-snug text-[#fa6a58]">
            Government
            <br />
            ministries
          </span>
        </div>

        <div className="absolute bottom-[2%] left-1/2 flex -translate-x-1/2 flex-col items-center gap-3">
          <div className="relative z-10 flex h-[50px] w-[50px] items-center justify-center rounded-full border border-[#2a2a2a] bg-[#151515]">
            <img src="/Icons/ngo%201.svg" alt="NGO" className="h-6 w-6 object-contain opacity-80" />
          </div>
          <span className="text-center text-[14px] font-medium leading-snug text-[#fa6a58]">
            NGOs and industry
            <br />
            bodies
          </span>
        </div>
      </div>
    </div>
  );
}
