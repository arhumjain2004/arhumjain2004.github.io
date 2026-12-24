// All three layers share a rounded isometric footprint.
const face =
  "M122 108 Q109 100 122 92 L246 24 Q260 16 274 24 L398 92 Q411 100 398 108 L274 177 Q260 185 246 177Z";
const edge =
  "M116 100 V119 Q116 125 122 128 L246 197 Q260 205 274 197 L398 128 Q404 125 404 119 V100Z";
function Plate({
  y,
  hot = false,
  children,
}: {
  y: number;
  hot?: boolean;
  children: React.ReactNode;
}) {
  return (
    <g transform={`translate(0 ${y})`}>
      <path d={edge} fill={hot ? "url(#ember)" : "url(#metal)"} />
      <path
        d={face}
        fill={hot ? "url(#orange)" : "url(#graphite)"}
        stroke={hot ? "#ffb270" : "#686970"}
        strokeWidth="1.5"
      />
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M${146 + i * 10} ${130 + i * 5.5}v5`}
          stroke={hot ? "white" : "#ff7139"}
          strokeWidth="4"
          strokeLinecap="round"
        />
      ))}
      {children}
    </g>
  );
}
export default function StackArt() {
  return (
    <svg className="art" viewBox="0 0 520 430" aria-hidden="true">
      <defs>
        <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r="1" fill="currentColor" opacity=".24" />
        </pattern>
        <linearGradient id="graphite" x2=".8" y2="1">
          <stop stopColor="#53555e" />
          <stop offset="1" stopColor="#17181e" />
        </linearGradient>
        <linearGradient id="metal">
          <stop stopColor="#36373e" />
          <stop offset=".47" stopColor="#15161a" />
          <stop offset=".5" stopColor="#303138" />
          <stop offset=".54" stopColor="#0c0d12" />
          <stop offset="1" stopColor="#25262d" />
        </linearGradient>
        <linearGradient id="orange" x2=".3" y2="1">
          <stop stopColor="#ff4800" />
          <stop offset="1" stopColor="#ff9044" />
        </linearGradient>
        <linearGradient id="ember">
          <stop stopColor="#ff681f" />
          <stop offset=".5" stopColor="#ff4700" />
          <stop offset="1" stopColor="#c33500" />
        </linearGradient>
        <filter id="blur" x="-50%" y="-100%" width="200%" height="300%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>
      <rect width="520" height="430" fill="url(#dots)" />
      <g stroke="currentColor" opacity=".36" fill="none">
        <path
          d="M30 92 260 220 490 92 M30 345 260 217 490 345 M260 0V430 M116 71V349 M404 71V349"
          strokeDasharray="4 5"
        />
        <path d="M72 124h14m-7-7v14 M445 314h14m-7-7v14 M428 49h14m-7-7v14 M76 377h14m-7-7v14" />
      </g>
      <g stroke="#f65b22" fill="none" strokeWidth="1.5">
        <path d="M18 229h48l85-48 M369 251l65-36h66 M346 294l67 38v34 M154 270l-77 43H33 M345 115l85-47h39" />
        {[
          [18, 229],
          [500, 215],
          [413, 366],
          [33, 313],
          [469, 68],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="4" fill="var(--bg)" />
        ))}
      </g>
      <path
        d={face}
        transform="translate(0 225)"
        filter="url(#blur)"
        opacity=".28"
      />
      <Plate y={190}>
        <path
          d={face}
          transform="translate(0 -1)"
          fill="#ff6416"
          opacity=".5"
          filter="url(#blur)"
        />
      </Plate>
      <Plate y={109} hot>
        <path
          d={face}
          transform="translate(39 -4) scale(.85)"
          opacity=".48"
          filter="url(#blur)"
        />
      </Plate>
      <Plate y={28}>
        <path
          d={face}
          transform="translate(23.4 9) scale(.91)"
          stroke="#ffffff"
          strokeOpacity=".17"
          fill="none"
        />
        <g
          transform="matrix(1 .55 -1 .55 260 100)"
          stroke="white"
          fill="none"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M-24 -19 -45 0 -24 19 M24 -19 45 0 24 19" />
          <path d="M9 -32 -9 32" stroke="#ff702f" />
        </g>
      </Plate>
    </svg>
  );
}
