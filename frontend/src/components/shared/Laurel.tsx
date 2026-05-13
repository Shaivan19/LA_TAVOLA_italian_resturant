interface LaurelProps {
  side: "left" | "right";
  color?: string;
  width?: number;
}

export default function Laurel({ side, color = "#C9953C", width = 90 }: LaurelProps) {
  const transform = side === "right" ? "scale(-1, 1)" : "scale(1, 1)";
  return (
    <svg
      width={width}
      height={width * 0.5}
      viewBox="0 0 90 45"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ transform }}
      aria-hidden
    >
      <path
        d="M5 22 Q 30 6, 60 12 T 88 22"
        stroke={color}
        strokeWidth="1.1"
        strokeLinecap="round"
        fill="none"
      />
      {[
        [18, 18, -20],
        [28, 14, -25],
        [38, 12, -30],
        [48, 12, -35],
        [58, 14, -32],
        [68, 18, -22],
      ].map(([cx, cy, rot], i) => (
        <ellipse
          key={i}
          cx={cx}
          cy={cy}
          rx="5"
          ry="2.2"
          fill={color}
          opacity="0.85"
          transform={`rotate(${rot} ${cx} ${cy})`}
        />
      ))}
      {[
        [22, 28, 20],
        [34, 32, 28],
        [46, 33, 32],
        [58, 32, 28],
        [70, 28, 18],
      ].map(([cx, cy, rot], i) => (
        <ellipse
          key={`b${i}`}
          cx={cx}
          cy={cy}
          rx="4.5"
          ry="2"
          fill={color}
          opacity="0.7"
          transform={`rotate(${rot} ${cx} ${cy})`}
        />
      ))}
    </svg>
  );
}
