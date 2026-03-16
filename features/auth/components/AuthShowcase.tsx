import Image from 'next/image';

export function AuthShowcase() {
  return (
    <div className="relative flex flex-col justify-center items-center w-full h-full bg-neutral-900 overflow-hidden rounded-[32px] p-6 lg:p-12 shadow-2xl">
      {/* Background Graphic */}
      <div className="absolute inset-0 bg-black/50 z-[1] mix-blend-multiply" />
      <Image
        src="/images/abstract-background-image.jpg"
        alt="Abstract background"
        fill
        className="absolute inset-0 w-full h-full object-cover opacity-50 select-none"
        priority
      />

      <div className="relative z-10 flex flex-col items-center justify-between w-full h-full py-8 lg:py-16 px-4">
        {/* Top spacing */}
        <div className="flex-1 flex items-center justify-center pb-24 z-20 relative">
          <h2 className="text-[#fff] text-3xl md:text-4xl xl:text-[48px] font-medium leading-tight max-w-2xl px-6 text-center tracking-tight drop-shadow-md">
            Access your personalized learning, latest research, and booked advisory sessions all in
            one place.
          </h2>
        </div>

        {/* Bottom card & dots */}
        <div className="flex flex-col items-center w-full max-w-[500px]">
          <div className="bg-[#1C1C1C]/60 backdrop-blur-xl border border-white/5 p-8 rounded-2xl w-full mb-12 shadow-inner">
            <p className="text-gray-300 text-[15px] leading-relaxed text-left opacity-90">
              Our work is guided by a small leadership core, supported by an independent Advisory
              Board and a flexible network of associate experts. This structure allows us to remain
              agile while drawing on deep expertise across research, policy, and practice.
            </p>
          </div>

          {/* Pagination Dots */}
          <div className="flex items-center space-x-[10px] pb-4">
            <div className="w-1.5 h-1.5 bg-white rotate-45 rounded-[1px] shadow-[0_0_8px_rgba(255,255,255,0.8)]"></div>
            <div className="w-1.5 h-1.5 bg-white/30 rotate-45 rounded-[1px]"></div>
            <div className="w-1.5 h-1.5 bg-white/30 rotate-45 rounded-[1px]"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
