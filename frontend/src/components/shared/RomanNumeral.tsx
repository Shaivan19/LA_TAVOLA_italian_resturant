interface RomanProps {
  numeral: string;
  className?: string;
}

export default function RomanNumeral({ numeral, className = "" }: RomanProps) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none select-none absolute font-cinzel text-gold ${className}`}
      style={{
        fontSize: "clamp(140px, 18vw, 240px)",
        opacity: 0.07,
        lineHeight: 1,
        letterSpacing: "0.05em",
      }}
    >
      {numeral}
    </span>
  );
}
