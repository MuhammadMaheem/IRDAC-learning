import Image from 'next/image';
import { cn } from '@/lib/utils';

interface CircularBadgeProps {
    className?: string;
}

export function CircularBadge({ className }: CircularBadgeProps) {
    return (
        <div
            className={cn(
                'rounded-full bg-white shadow-xl flex items-center justify-center ',
                className
            )}
        >
            <div className="relative w-full h-full flex items-center justify-center rounded-full">
                {/* Outer white ring with text */}
                <div className="absolute inset-0 rounded-full border border-gray-100" />

                {/* Inner Red Circle */}
                <div className="absolute inset-[15%] rounded-full bg-[#FC6B5B] flex items-center justify-center shadow-inner z-20 overflow-hidden">
                    <Image
                        src="/Icons/Logo.jpg"
                        alt="IRDAC Logo"
                        width={160}
                        height={160}
                        className="w-full h-full object-contain"
                    />
                </div>

                {/* Decorative Outlined Dots */}
                <div className="absolute right-[41.66%] left-[54.31%] bottom-[90.59%] top-[5.38%] w-[4%] h-[4%] rounded-full border-2 border-[#1e1e1e] z-10" />
                <div className="absolute right-[88.86%] left-[7.11%] bottom-[33.6%] top-[62.37%] w-[4%] h-[4%] rounded-full border-2 border-[#1e1e1e] z-10" />
                <div className="absolute right-[14.6%] left-[81.37%] bottom-[20.94%] top-[75.04%] w-[4%] h-[4%] rounded-full border-2 border-[#1e1e1e] z-10" />

                {/* Curved Circular Text around the white circle */}
                <svg
                    viewBox="0 0 200 200"
                    className="absolute inset-[-1%] w-[102%] h-[102%] z-10 transform -rotate-90"
                >
                    <path
                        id="curve"
                        d="M 100, 100 m -82, 0 a 82,82 0 1,1 164,0 a 82,82 0 1,1 -164,0"
                        fill="transparent"
                    />
                    <text
                        fill="#1e1e1e"
                        className="text-[15px] font-semibold tracking-[0.24em] uppercase"
                    >
                        <textPath href="#curve" startOffset="0">
                            IRDAC LEARNING • IRDAC LEARNING • IRDAC LEARNING •
                        </textPath>
                    </text>
                </svg>
            </div>
        </div>
    );
}
