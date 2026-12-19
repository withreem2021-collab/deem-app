interface RadialRingProps {
  value: number;
  color: string;
  size?: number;
  label?: string;
}

export function RadialRing({
  value,
  color,
  size = 138,
  label = 'مكتمل',
}: RadialRingProps) {
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, value));
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className="relative shrink-0 grid place-items-center"
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 110 110"
        className="w-full h-full -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="55"
          cy="55"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          className="text-white/35"
        />
        <circle
          cx="55"
          cy="55"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition: 'stroke-dashoffset 0.55s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <strong className="font-mono text-2xl font-semibold text-[#152d2b] tabular-nums">
          {clamped}%
        </strong>
        <span className="mt-1 text-[11px] text-[#5d706c]">{label}</span>
      </div>
    </div>
  );
}
