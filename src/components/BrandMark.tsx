interface BrandMarkProps {
  size?: 'sm' | 'md';
  className?: string;
}

export function BrandMark({ size = 'md', className = '' }: BrandMarkProps) {
  const boxClass = size === 'sm' ? 'h-6 w-6 rounded-md' : 'h-8 w-8 rounded-lg';
  const gradId = size === 'sm' ? 'infinitium-grad-sm' : 'infinitium-grad-md';

  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center border border-sky-400/30 bg-[#0D1424] shadow-[inset_0_1px_0_rgba(186,230,253,0.08)] ${boxClass} ${className}`}
    >
      <svg
        viewBox="0 0 32 32"
        fill="none"
        className={size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'}
      >
        <defs>
          <linearGradient id={gradId} x1="4" y1="10" x2="28" y2="22" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#BAE6FD" />
            <stop offset="55%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0EA5E9" />
          </linearGradient>
        </defs>
        <line
          x1="16"
          y1="5.5"
          x2="16"
          y2="7.5"
          stroke="#38BDF8"
          strokeOpacity="0.4"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <line
          x1="16"
          y1="24.5"
          x2="16"
          y2="26.5"
          stroke="#38BDF8"
          strokeOpacity="0.4"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M9.6 20.2c-2.45 0-4.4-1.88-4.4-4.2s1.95-4.2 4.4-4.2c3.2 0 4.9 2.9 6.4 4.2 1.5 1.3 3.2 4.2 6.4 4.2 2.45 0 4.4-1.88 4.4-4.2s-1.95-4.2-4.4-4.2c-3.2 0-4.9 2.9-6.4 4.2-1.5 1.3-3.2 4.2-6.4 4.2Z"
          stroke={`url(#${gradId})`}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
