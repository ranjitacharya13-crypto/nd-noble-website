/**
 * The ND-NOBLE ornamental wheel — an original geometric signature built from
 * concentric rings, radial rays and an eight-point inner star.
 */
export default function WheelMark({ className = '', title, decorative = true }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : title}
      preserveAspectRatio="xMidYMid meet"
    >
      {!decorative && <title>{title}</title>}
      <circle cx="100" cy="100" r="96" stroke="currentColor" strokeWidth="0.7" opacity="0.4" />
      <circle cx="100" cy="100" r="82" stroke="currentColor" strokeWidth="1.1" opacity="0.8" />
      <circle cx="100" cy="100" r="64" stroke="currentColor" strokeWidth="0.6" opacity="0.45" />
      <circle cx="100" cy="100" r="34" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />

      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (i * 360) / 16;
        return (
          <line
            key={`ray-${i}`}
            x1="100"
            y1="26"
            x2="100"
            y2="36"
            stroke="currentColor"
            strokeWidth={i % 2 === 0 ? '1.2' : '0.6'}
            opacity={i % 2 === 0 ? '0.9' : '0.45'}
            transform={`rotate(${angle} 100 100)`}
          />
        );
      })}

      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * 360) / 8;
        return (
          <path
            key={`petal-${i}`}
            d="M100 66 L106 84 L100 100 L94 84 Z"
            stroke="currentColor"
            strokeWidth="0.8"
            opacity="0.75"
            transform={`rotate(${angle} 100 100)`}
          />
        );
      })}

      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * 360 + 22.5) / 8;
        return (
          <circle
            key={`node-${i}`}
            cx="100"
            cy="18"
            r="1.8"
            fill="currentColor"
            opacity="0.85"
            transform={`rotate(${angle} 100 100)`}
          />
        );
      })}

      <circle cx="100" cy="100" r="7" stroke="currentColor" strokeWidth="1" />
      <circle cx="100" cy="100" r="2" fill="currentColor" />
    </svg>
  );
}
