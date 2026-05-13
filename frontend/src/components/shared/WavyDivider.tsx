interface WavyDividerProps {
  color?: string;
  width?: number;
  className?: string;
}

export default function WavyDivider({ color = "#C9953C", width = 220, className }: WavyDividerProps) {
  return (
    <svg
      className={className}
      width={width}
      height={14}
      viewBox="0 0 220 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M2 7 Q 18 -2, 36 7 T 72 7 T 108 7 T 144 7 T 180 7 T 218 7"
        stroke={color}
        strokeWidth="1.1"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="110" cy="7" r="1.8" fill={color} />
    </svg>
  );
}
